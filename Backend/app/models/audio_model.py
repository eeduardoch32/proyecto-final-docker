from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text, Numeric
from sqlalchemy.orm import relationship
from database import Base


class Audio(Base):
    __tablename__ = "tb_audio"
    id_audio = Column(Integer, primary_key=True, index=True)
    nombre_archivo = Column(String)
    fecha_grabacion = Column(DateTime)
    duracion = Column(Integer)
    formato = Column(String)
    id_mongo = Column(String)  # <-- clave del archivo en MongoDB
    id_agente = Column(Integer, ForeignKey("tb_agente.id_agente") )
    id_estado = Column(Integer, ForeignKey("tb_estado.id_estado"))

 
    texto_transcrito = Column(Text)

    # Análisis de sentimiento
    sentimiento = Column(String(20))
    puntaje_sentimiento = Column(Numeric(5,2))

    # Clasificación (Random Forest)
    categoria = Column(String(100))
    probabilidad = Column(Numeric(5,2))
    modelo = Column(String(50))
    fecha_clasificacion = Column(DateTime)

    estado = relationship("Estado", backref="audios")
    agente = relationship("Agente", backref="audios")
    