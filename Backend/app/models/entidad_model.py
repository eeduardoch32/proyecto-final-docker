from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from database import Base
from models.custom_types import BitBoolean


class Entidad(Base):
    __tablename__ = "tb_entidad"
    id_entidad = Column(Integer, primary_key=True, index=True)
    id_tipo_documento = Column(Integer, ForeignKey("tb_tipo_documento.id_tipo_documento"))
    num_tipo_documento = Column(String(11))
    nombres =  Column(String(300))
    apellidos =  Column(String(300))
    razon_social =  Column(String(300))
    activo = Column(BitBoolean, default=True)
    usu_creacion = Column(String(20))
    fec_creacion = Column(DateTime)
    usu_ult_modificacion = Column(String(20), nullable=True)
    fec_ult_modificacion = Column(DateTime, nullable=True)
    ind_eliminacion = Column(BitBoolean, default=False)
    usu_eliminacion = Column(String(20), nullable=True)
    fec_eliminacion = Column(DateTime, nullable=True)

    tipo_documento = relationship("TipoDocumento", back_populates="entidades")
    
    campanias = relationship("CampaniaEntidad", back_populates="entidad")


