from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from passlib.context import CryptContext
from jose import jwt
import pyotp
from datetime import datetime, timedelta

from database import get_db
from models.usuario_model import Usuario
from models.perfil_model import Perfil
from models.seguridad_autorizacion_model import SeguridadAutorizacion
from models.seguridad_concepto_model import SeguridadConcepto
from sqlalchemy import text


auth_router = APIRouter(prefix="/auth", tags=["Autenticación"])

SECRET_KEY = "clave_ultra_secreta"
ALGORITHM = "HS256"
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class Codigo2FARequest(BaseModel):
    username: str
    codigo: str


class LoginRequest(BaseModel):
    username: str
    password: str


@auth_router.post("/login")
def login(data: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(Usuario).filter(Usuario.username == data.username).first()


    if not user or not pwd_context.verify(data.password, user.password):
        raise HTTPException(status_code=401, detail="Credenciales inválidas")
    
    if user.activo == b'0':
        raise HTTPException(status_code=403, detail="Usuario inactivo")

    return {"step": "2fa"}  # El frontend ahora debe pedir el código 2FA





@auth_router.post("/verificar-2fa")
def verificar_2fa(data: Codigo2FARequest, db: Session = Depends(get_db)):
    user = db.query(Usuario).filter(Usuario.username == data.username).first()
    if not user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")

    if not user.secret_2fa:
        raise HTTPException(status_code=400, detail="Usuario no tiene clave 2FA")

    totp = pyotp.TOTP(user.secret_2fa)
    if not totp.verify(data.codigo):
        raise HTTPException(status_code=401, detail="Código 2FA inválido")

    # Consulta para obtener acciones (objeto) relacionadas al perfil
    query = text("""
        SELECT c.objeto
        FROM tb_seguridad_autorizaciones a
        JOIN tb_seguridad_concepto c
            ON a.cod_aplicacion = c.cod_aplicacion
            AND a.grupo = c.grupo
            AND a.concepto = c.concepto
        WHERE a.cod_perfil = :cod_perfil
          AND c.objeto IS NOT NULL
          AND c.objeto != ''
    """)
    result = db.execute(query, {"cod_perfil": user.cod_perfil})
    acciones = [row.objeto.strip() for row in result if row.objeto]

    # Token JWT
    now = datetime.utcnow()
    token_payload = {
        "sub": user.username,
        "roles": acciones,
        "iat": now.timestamp(),
        "exp": (now + timedelta(hours=1)).timestamp()
    }
    token = jwt.encode(token_payload, SECRET_KEY, algorithm=ALGORITHM)

    # Estructura de respuesta
    return {
        "usuario": {
            "username": user.username,
            "nombres": user.nombres,
            "apellidos": user.apellidos,
            "email": user.email,
            "fecRegistro": user.fec_creacion
        },
        "aplicaciones": [
            {
                "codigo": "CC",
                "token": token,
                "perfiles": ["Administrador"],
                "perfilesDetails": [
                    {
                        "app": "CC",
                        "perfil": user.cod_perfil,
                        "desPerfil": "Administrador"
                    }
                ],
                "acciones": acciones
            }
        ]
    }

