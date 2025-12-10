from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.orm import relationship
from database import Base
from models.custom_types import BitBoolean

class TipoDocumento(Base):
    __tablename__ = "tb_tipo_documento"

    id_tipo_documento = Column(Integer, primary_key=True, index=True)
    nom_tipo_documento = Column(String)
    activo = Column(BitBoolean)
    usu_creacion = Column(String(20))
    fec_creacion = Column(DateTime)
    usu_ult_modificacion = Column(String(20))
    fec_ult_modificacion = Column(DateTime)
    ind_eliminacion = Column(BitBoolean)
    usu_eliminacion = Column(String(20))
    fec_eliminacion = Column(DateTime)

    entidades = relationship("Entidad", back_populates="tipo_documento")
