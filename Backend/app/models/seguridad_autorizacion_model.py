from sqlalchemy import Column, Integer, String,DateTime, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from database import Base
from sqlalchemy import PrimaryKeyConstraint

class SeguridadAutorizacion(Base):
    __tablename__ = "tb_seguridad_autorizaciones"

    cod_aplicacion = Column(String)
    grupo = Column(String)
    concepto = Column(String)
    cod_perfil = Column(String)
    opcion_agregar_flag = Column(String)
    opcion_modificar_flag = Column(String)
    opcion_borrar_flag = Column(String)

    __table_args__ = (
    PrimaryKeyConstraint('cod_aplicacion', 'grupo', 'concepto','cod_perfil'),
)
