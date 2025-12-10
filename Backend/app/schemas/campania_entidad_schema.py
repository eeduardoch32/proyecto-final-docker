from pydantic import BaseModel
from typing import Optional
from datetime import datetime, date

class CampaniaEntidadBase(BaseModel):
    id_entidad: int
    id_campania: int
    activo: Optional[bool] = True   
    usu_creacion: str
    fec_creacion: datetime
    usu_ult_modificacion: Optional[str] = None
    fec_ult_modificacion: Optional[datetime] = None
    ind_eliminacion: Optional[bool] = False   
    usu_eliminacion: Optional[str] = None
    fec_eliminacion: Optional[datetime] = None


class CampaniaEntidadCreate(CampaniaEntidadBase):
    pass

class CampaniaEntidadUpdate(CampaniaEntidadBase):
    pass


class CampaniaEntidadOutDetalle(BaseModel):
    id_entidad: int
    id_campania: int
    razon_social: str
    nom_campania: str
    activo: bool
    nombres: str
    apellidos: str


class CampaniaEntidadDarBaja(BaseModel):
    usu_eliminacion: str

class CampaniaEntidadOut(CampaniaEntidadBase):

    id_entidad: int
    id_campania: int


    class Config:
        from_attributes = True
