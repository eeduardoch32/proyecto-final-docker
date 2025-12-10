from sqlalchemy.orm import Session
import models.campania_model as models
import schemas
from schemas.auditoria_schema import AuditoriaCreate
from crud import auditoria_crud
from datetime import datetime

def get_campanias(db: Session):
    return db.query(models.Campania).filter(models.Campania.ind_eliminacion == False).all()

def get_campania(db: Session, id_campania: int):
    return db.query(models.Campania).filter(models.Campania.id_campania == id_campania).first()

def create_campania(db: Session, campania: schemas.CampaniaCreate):
    
    db_campania = models.Campania(**campania.dict())
    db.add(db_campania)
    db.commit()
    db.refresh(db_campania)

    #registrar en auditoría
    audit = AuditoriaCreate(
        modulo="Campañas",
        accion="REGISTRAR",
        descripcion=f"Se creó campaña {db_campania.nom_campania}",
        usu_creacion=db_campania.usu_creacion
    )
    auditoria_crud.create_auditoria(db, audit)

    return db_campania

def update_campania(db: Session, id_campania: int, campania: schemas.CampaniaUpdate):
    
    db_campania = get_campania(db, id_campania)
    if not db_campania:
        return None
    for key, value in campania.dict().items():
        setattr(db_campania, key, value)
    db.commit()
    db.refresh(db_campania)

     #registrar en auditoría
    audit = AuditoriaCreate(
        modulo="Campañas",
        accion="MODIFICAR",
        descripcion=f"Se actualizó campaña {db_campania.nom_campania}",
        usu_creacion=db_campania.usu_ult_modificacion
    )
    auditoria_crud.create_auditoria(db, audit)

    return db_campania

def delete_campania(db: Session, id_campania: int):
    db_campania = get_campania(db, id_campania)
    if not db_campania:
        return None
    db.delete(db_campania)
    db.commit()
    return db_campania

def dar_baja_campania(db: Session, id_campania: int, usu_eliminacion: str):
    db_campania = get_campania(db, id_campania)
    if not db_campania:
        return None

    db_campania.ind_eliminacion = True
    db_campania.usu_eliminacion = usu_eliminacion
    db_campania.fec_eliminacion = datetime.now()

    db.commit()
    db.refresh(db_campania)

    # Registrar en auditoría
    audit = AuditoriaCreate(
        modulo="Campañas",
        accion="ELIMINAR",
        descripcion=f"Se dio de baja la campaña {db_campania.nom_campania}",
        usu_creacion=usu_eliminacion
    )
    auditoria_crud.create_auditoria(db, audit)

    return db_campania
