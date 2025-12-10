from typing import Optional
from pydantic import BaseModel
from datetime import datetime, date

class UsuarioBase(BaseModel):
    username: str
    password: str
    cod_perfil: str
    secret_2fa: str
    email: Optional[str] = None
    nombres: Optional[str] = None
    apellidos: Optional[str] = None
    fec_inicio: Optional[date] = None 
    fec_fin: Optional[date] = None 
    activo: Optional[bool] = True   
    usu_creacion: str
    fec_creacion: datetime
    usu_ult_modificacion: Optional[str] = None
    fec_ult_modificacion: Optional[datetime] = None
    ind_eliminacion: Optional[bool] = False   
    usu_eliminacion: Optional[str] = None
    fec_eliminacion: Optional[datetime] = None

class UsuarioCreate(UsuarioBase):
    pass

class UsuarioUpdate(UsuarioBase):
    pass

class UsuarioOut(UsuarioBase):
    id_usuario: int

    class Config:
        from_attributes  = True



#Nuevo esquema solo para cobertura
class CoberturaUpdate(BaseModel):
    fec_inicio: Optional[date] = None
    fec_fin: Optional[date] = None
