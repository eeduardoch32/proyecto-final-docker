from sqlalchemy import Column, Integer, String, Text, DateTime, func
from sqlalchemy.ext.declarative import declarative_base


Base = declarative_base()

class Auditoria(Base):
    __tablename__ = "tb_auditoria"

    id_auditoria = Column(Integer, primary_key=True, index=True)
    modulo = Column(String(100), nullable=False)
    accion = Column(String(200), nullable=False)
    descripcion = Column(Text, nullable=False)
    usu_creacion = Column(String(20), nullable=False)
    fec_creacion = Column(DateTime, server_default=func.now(), nullable=False)
