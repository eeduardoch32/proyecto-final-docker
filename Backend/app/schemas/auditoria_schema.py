from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class AuditoriaBase(BaseModel):
    modulo: str
    accion: str
    descripcion: Optional[str] = None
    usu_creacion: str

class AuditoriaCreate(AuditoriaBase):
    pass

class AuditoriaResponse(AuditoriaBase):
    id_auditoria: int
    fec_creacion: datetime

    class Config:
       from_attributes  = True
