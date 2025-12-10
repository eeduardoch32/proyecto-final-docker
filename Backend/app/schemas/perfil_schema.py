from pydantic import BaseModel
from typing import Optional
from datetime import datetime, date

class PerfilBase(BaseModel):
    nombre: str
    activo: bool
    usu_creacion: str
    fec_creacion: datetime
    usu_ult_modificacion: Optional[str]
    fec_ult_modificacion: Optional[datetime]
    ind_eliminacion: bool
    usu_eliminacion: Optional[str]
    fec_eliminacion: Optional[datetime]

class PerfilCreate(PerfilBase):
    pass

class PerfilUpdate(PerfilBase):
    pass

class PerfilOut(PerfilBase):
    id_perfil: int

    class Config:
        from_attributes  = True
