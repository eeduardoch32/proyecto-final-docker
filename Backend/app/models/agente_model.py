from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from database import Base
from models.custom_types import BitBoolean

class Agente(Base):
    __tablename__ = "tb_agente"
    id_agente = Column(Integer, primary_key=True, index=True)
    nombre = Column(String)
    habilidades = Column(String)
    turno = Column(String)
     
    activo = Column(BitBoolean, default=True)
    usu_creacion = Column(String(20))
    fec_creacion = Column(DateTime)
    usu_ult_modificacion = Column(String(20), nullable=True)
    fec_ult_modificacion = Column(DateTime, nullable=True)
    ind_eliminacion = Column(BitBoolean, default=False)
    usu_eliminacion = Column(String(20), nullable=True)
    fec_eliminacion = Column(DateTime, nullable=True)

    id_entidad = Column(Integer)