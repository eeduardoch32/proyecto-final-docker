from sqlalchemy.orm import Session
import models.perfil_model as models
import schemas

def get_perfiles(db: Session):
    return db.query(models.Perfil).all()

def get_perfil(db: Session, id_perfil: int):
    return db.query(models.Perfil).filter(models.Perfil.id_perfil == id_perfil).first()

def create_perfil(db: Session, perfil: schemas.PerfilCreate):
    db_perfil = models.Perfil(**perfil.dict())
    db.add(db_perfil)
    db.commit()
    db.refresh(db_perfil)
    return db_perfil

def update_perfil(db: Session, id_perfil: int, perfil: schemas.PerfilCreate):
    db_perfil = get_perfil(db, id_perfil)
    if not db_perfil:
        return None
    for key, value in perfil.dict().items():
        setattr(db_perfil, key, value)
    db.commit()
    db.refresh(db_perfil)
    return db_perfil

def delete_perfil(db: Session, id_perfil: int):
    db_perfil = get_perfil(db, id_perfil)
    if not db_perfil:
        return None
    db.delete(db_perfil)
    db.commit()
    return db_perfil
