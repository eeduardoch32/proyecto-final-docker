from typing import Optional
from pydantic import BaseModel
from datetime import datetime, date

class TipoDocumentoBase(BaseModel):
    nom_tipo_documento: str
    activo: Optional[bool] = True   
    usu_creacion: str
    fec_creacion: datetime
    usu_ult_modificacion: Optional[str] = None
    fec_ult_modificacion: Optional[datetime] = None
    ind_eliminacion: Optional[bool] = False   
    usu_eliminacion: Optional[str] = None
    fec_eliminacion: Optional[datetime] = None


class PerfilCreate(TipoDocumentoBase):
    pass

class PerfilUpdate(TipoDocumentoBase):
    pass

class PerfilOut(TipoDocumentoBase):
    id_tipo_documento: int

    class Config:
        from_attributes  = True
