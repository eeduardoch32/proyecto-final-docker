from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from database import Base

class Estado(Base):
    __tablename__ = "tb_estado"

    id_estado = Column(Integer, primary_key=True, index=True)
    nombre_estado = Column(String)

