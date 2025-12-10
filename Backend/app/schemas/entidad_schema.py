from pydantic import BaseModel
from typing import Optional
from datetime import datetime, date

class EntidadBase(BaseModel):
    id_tipo_documento: int
    num_tipo_documento: Optional[str]
    nombres: Optional[str]
    apellidos: Optional[str]
    razon_social: Optional[str]
    activo: Optional[bool] = True   
    usu_creacion: str
    fec_creacion: datetime
    usu_ult_modificacion: Optional[str] = None
    fec_ult_modificacion: Optional[datetime] = None
    ind_eliminacion: Optional[bool] = False   
    usu_eliminacion: Optional[str] = None
    fec_eliminacion: Optional[datetime] = None


class EntidadCreate(EntidadBase):
    pass

class EntidadUpdate(EntidadBase):
    pass

class EntidadOut(EntidadBase):
    id_entidad: int


class EntidadDarBaja(BaseModel):
    usu_eliminacion: str

class EntidadOutDetalle(BaseModel):
    id_entidad: int
    id_tipo_documento: int
    nom_tipo_documento: str
    num_tipo_documento: Optional[str]
    nombres: Optional[str]
    apellidos: Optional[str]
    razon_social: Optional[str]
    activo: bool
    usu_creacion: str
    fec_creacion: datetime 
    ind_eliminacion: bool


    class Config:
        from_attributes  = True