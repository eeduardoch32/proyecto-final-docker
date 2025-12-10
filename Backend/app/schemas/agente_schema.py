from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class AgenteBase(BaseModel):
  
    nombre: str
    habilidades: Optional[str]
    turno: Optional[str]
    id_entidad: Optional[int]
    activo: bool
    usu_creacion: str
    fec_creacion: datetime 
    ind_eliminacion: bool

class AgenteCreate(AgenteBase):
    pass

class AgenteUpdate(AgenteBase):
    pass

class AgenteOut(AgenteBase):
    id_agente: int

    class Config:
        from_attributes  = True
