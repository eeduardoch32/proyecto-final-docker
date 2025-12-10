from sqlalchemy import Column, Integer, String,DateTime, Boolean, ForeignKey, Date
from sqlalchemy.orm import relationship
from database import Base
from models.custom_types import BitBoolean

class Usuario(Base):
    __tablename__ = "tb_usuario"

    id_usuario = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True)
    password = Column(String)
    cod_perfil = Column(String, ForeignKey("tb_perfil.cod_perfil"))
    secret_2fa = Column(String, nullable=True) 
    email = Column(String)
    nombres = Column(String)
    apellidos = Column(String)
    fec_inicio = Column(Date)
    fec_fin = Column(Date)
    activo = Column(BitBoolean, default=True)
    usu_creacion = Column(String(20))
    fec_creacion = Column(DateTime)
    usu_ult_modificacion = Column(String(20))
    fec_ult_modificacion = Column(DateTime)
    ind_eliminacion = Column(BitBoolean, default=False)
    usu_eliminacion = Column(String(20))
    fec_eliminacion = Column(DateTime)


    perfil = relationship("Perfil", back_populates="usuarios")
