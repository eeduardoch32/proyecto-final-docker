from pydantic import BaseModel


class EstadoBase(BaseModel):
    id_estado: int
    nombre_estado: str


class EstadoOut(EstadoBase):
    id_estado: int

    class Config:
        from_attributes  = True
