from sqlalchemy import Column, Integer, String, Date, Boolean, DateTime
from sqlalchemy.orm import relationship
from database import Base
from models.custom_types import BitBoolean


class Campania(Base):
    __tablename__ = "tb_campania"
    id_campania = Column(Integer, primary_key=True, index=True)
    nom_campania = Column(String(300), nullable=False)
    fec_inicio = Column(Date)
    fec_fin =  Column(Date)
    activo = Column(BitBoolean, default=True)
    usu_creacion = Column(String(20))
    fec_creacion = Column(DateTime)
    usu_ult_modificacion = Column(String(20), nullable=True)
    fec_ult_modificacion = Column(DateTime, nullable=True)
    ind_eliminacion = Column(BitBoolean, default=False)
    usu_eliminacion = Column(String(20), nullable=True)
    fec_eliminacion = Column(DateTime, nullable=True)

    entidades = relationship("CampaniaEntidad", back_populates="campania")