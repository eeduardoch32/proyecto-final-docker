from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from .estado_schema import EstadoBase
from .agente_schema import AgenteBase

class AudioBase(BaseModel):
    nombre_archivo: str
    fecha_grabacion: datetime
    duracion: Optional[int]
    formato: Optional[str]
    id_mongo:str
    estado: EstadoBase  # ← ¡Aquí enlazas el nombre del Estado!
    agente: AgenteBase  # ← ¡Aquí enlazas el nombre del Agente!

class AudioCreate(AudioBase):
    pass

class AudioUpdate(AudioBase):
    pass

class AudioOut(AudioBase):
    id_audio: int

    class Config:
        from_attributes  = True

