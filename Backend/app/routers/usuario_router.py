from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import crud.usuario_crud as crud_usuario
import schemas.usuario_schema as sc
from database import get_db

router = APIRouter(prefix="/usuarios", tags=["Usuarios"])

@router.post("/", response_model=sc.UsuarioOut)
def crear_usuario(a: sc.UsuarioCreate, db: Session = Depends(get_db)):
    return crud_usuario.create_usuario(db, a)

@router.get("/", response_model=list[sc.UsuarioOut])
def listar_usuarios(db: Session = Depends(get_db)):
    return crud_usuario.get_usuarios(db)

@router.get("/{id_usuario}", response_model=sc.UsuarioOut)
def obtener_usuario(id_usuario: int, db: Session = Depends(get_db)):
    db_a = crud_usuario.get_usuario(db, id_usuario)
    if not db_a:
        raise HTTPException(404, "Usuario no encontrado")
    return db_a

@router.put("/{id_usuario}", response_model=sc.UsuarioOut)
def actualizar_usuario(id_usuario: int, a: sc.UsuarioUpdate, db: Session = Depends(get_db)):
    updated = crud_usuario.update_usuario(db, id_usuario, a)
    if not updated:
        raise HTTPException(404, "Usuario no encontrado")
    return updated

@router.delete("/{id_usuario}")
def eliminar_usuario(id_usuario: int, db: Session = Depends(get_db)):
    deleted = crud_usuario.delete_usuario(db, id_usuario)
    if not deleted:
        raise HTTPException(404, "Usuario no encontrado")
    return {"mensaje": "Usuario eliminado"}


@router.patch("/{id_usuario}/cobertura", response_model=sc.UsuarioOut)
def actualizar_cobertura(id_usuario: int, cobertura: sc.CoberturaUpdate, db: Session = Depends(get_db)):
    updated = crud_usuario.update_cobertura(db, id_usuario, cobertura)
    if not updated:
        raise HTTPException(404, "Usuario no encontrado")
    return updated
