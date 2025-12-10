from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from database import Base
from models.custom_types import BitBoolean

class CampaniaEntidad(Base):
    __tablename__ = "tb_campania_entidad"

    id_entidad = Column(Integer, ForeignKey("tb_entidad.id_entidad"), primary_key=True)
    id_campania = Column(Integer, ForeignKey("tb_campania.id_campania"), primary_key=True)
    activo = Column(BitBoolean, default=True)
    usu_creacion = Column(String(20))
    fec_creacion = Column(DateTime)
    usu_ult_modificacion = Column(String(20), nullable=True)
    fec_ult_modificacion = Column(DateTime, nullable=True)
    ind_eliminacion = Column(BitBoolean, default=False)
    usu_eliminacion = Column(String(20), nullable=True)
    fec_eliminacion = Column(DateTime, nullable=True)

    entidad = relationship("Entidad", back_populates="campanias")
    campania = relationship("Campania", back_populates="entidades")
