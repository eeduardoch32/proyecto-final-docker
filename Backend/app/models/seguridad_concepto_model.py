from sqlalchemy import Column, Integer, String,DateTime, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from database import Base
from sqlalchemy import PrimaryKeyConstraint

class SeguridadConcepto(Base):
    __tablename__ = "tb_seguridad_concepto"

    cod_aplicacion = Column(String)
    grupo = Column(String)
    concepto = Column(String)
    descripcion = Column(String)
    tipo_objeto = Column(String)
    objeto = Column(String)
    objeto_window = Column(String)

    __table_args__ = (
    PrimaryKeyConstraint('cod_aplicacion', 'grupo', 'concepto'),
)