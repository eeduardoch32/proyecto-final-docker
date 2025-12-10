from pydantic import BaseModel
from typing import Optional
from datetime import datetime, date

class CampaniaBase(BaseModel):
    nom_campania: str
    fec_inicio: Optional[date]
    fec_fin: Optional[date]
    activo: Optional[bool] = True   
    usu_creacion: str
    fec_creacion: datetime
    usu_ult_modificacion: Optional[str] = None
    fec_ult_modificacion: Optional[datetime] = None
    ind_eliminacion: Optional[bool] = False   
    usu_eliminacion: Optional[str] = None
    fec_eliminacion: Optional[datetime] = None
    


class CampaniaCreate(CampaniaBase):
    pass

class CampaniaUpdate(CampaniaBase):
    pass

class CampaniaDarBaja(BaseModel):
    usu_eliminacion: str

class CampaniaOut(CampaniaBase):
    id_campania: int

    class Config:
        from_attributes  = True
