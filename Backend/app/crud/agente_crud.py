from sqlalchemy.orm import Session
import models.agente_model as models
import schemas

def get_agentes(db: Session):
    return db.query(models.Agente).all()

def get_agente(db: Session, id_agente: int):
    return db.query(models.Agente).filter(models.Agente.id_agente == id_agente).first()

def create_agente(db: Session, agente: schemas.AgenteCreate):
    db_agente = models.Agente(**agente.dict())
    db.add(db_agente)
    db.commit()
    db.refresh(db_agente)
    return db_agente

def update_agente(db: Session, id_agente: int, agente: schemas.AgenteUpdate):
    db_agente = get_agente(db, id_agente)
    if not db_agente:
        return None
    for key, value in agente.dict().items():
        setattr(db_agente, key, value)
    db.commit()
    db.refresh(db_agente)
    return db_agente

def delete_agente(db: Session, id_agente: int):
    db_agente = get_agente(db, id_agente)
    if not db_agente:
        return None
    db.delete(db_agente)
    db.commit()
    return db_agente
