from sqlalchemy.orm import Session
from models.auditoria_model import Auditoria
from schemas.auditoria_schema import AuditoriaCreate

def create_auditoria(db: Session, auditoria: AuditoriaCreate):
    db_auditoria = Auditoria(**auditoria.dict())
    db.add(db_auditoria)
    db.commit()
    db.refresh(db_auditoria)
    return db_auditoria

def get_auditorias(db: Session, skip: int = 0, limit: int = 100):
    return db.query(Auditoria).order_by(Auditoria.fec_creacion.desc()).offset(skip).limit(limit).all()

def obtener_auditorias(db: Session):
    return db.query(Auditoria).all()