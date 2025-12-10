from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.orm import relationship
from database import Base
from models.custom_types import BitBoolean

class Perfil(Base):
    __tablename__ = "tb_perfil"

    cod_perfil = Column(String, primary_key=True, index=True)
    nombre_perfil = Column(String)
    activo = Column(BitBoolean)
    usu_creacion = Column(String(20))
    fec_creacion = Column(DateTime)
    usu_ult_modificacion = Column(String(20))
    fec_ult_modificacion = Column(DateTime)
    ind_eliminacion = Column(BitBoolean)
    usu_eliminacion = Column(String(20))
    fec_eliminacion = Column(DateTime)

    usuarios = relationship("Usuario", back_populates="perfil")
