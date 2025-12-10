from sqlalchemy.orm import Session
import models.campania_entidad_model as model
import schemas.campania_entidad_schema as schema
from sqlalchemy import select
from models.entidad_model import Entidad
from models.campania_model import Campania
from datetime import datetime
from schemas.auditoria_schema import AuditoriaCreate
from crud import auditoria_crud

def get_campanias_entidades(db: Session):
    stmt = (
        select(
            model.CampaniaEntidad.id_entidad,
            Entidad.razon_social,
            Entidad.nombres,
            Entidad.apellidos,
            model.CampaniaEntidad.id_campania,
            Campania.nom_campania,
            model.CampaniaEntidad.activo
        )
        .join(Entidad, Entidad.id_entidad == model.CampaniaEntidad.id_entidad)
        .join(Campania, Campania.id_campania == model.CampaniaEntidad.id_campania)
        .where(model.CampaniaEntidad.ind_eliminacion == False)
    )
    return db.execute(stmt).all()

def get_campania_entidad(db: Session, id_campania: int, id_entidad: int):
 stmt = (
        select(
            model.CampaniaEntidad.id_entidad,
            Entidad.razon_social,
            Entidad.nombres,
            Entidad.apellidos,
            model.CampaniaEntidad.id_campania,
            Campania.nom_campania,
            model.CampaniaEntidad.activo
        )
        .join(Entidad, Entidad.id_entidad == model.CampaniaEntidad.id_entidad)
        .join(Campania, Campania.id_campania == model.CampaniaEntidad.id_campania)
        .where(model.CampaniaEntidad.id_entidad==id_entidad and model.CampaniaEntidad.id_campania==id_campania)
    )
 return db.execute(stmt).first()



def create_campania_entidad(db: Session, data: schema.CampaniaEntidadCreate):
    db_obj = model.CampaniaEntidad(**data.dict())
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)

    #registrar en auditoría
    audit = AuditoriaCreate(
        modulo="Campañas-Entidades",
        accion="REGISTRAR",
        descripcion=f"Se creó campaña-entidad {db_obj.id_campania}",
        usu_creacion=db_obj.usu_creacion
    )
    auditoria_crud.create_auditoria(db, audit)

    return db_obj

def update_campania_entidad(db: Session, id_entidad: int, id_campania: int, data: schema.CampaniaEntidadUpdate):
    db_obj = db.query(model.CampaniaEntidad).filter(
        model.CampaniaEntidad.id_entidad == id_entidad,
        model.CampaniaEntidad.id_campania == id_campania
    ).first()
    if not db_obj:
        return None
    for key, value in data.dict(exclude_unset=True).items():
        setattr(db_obj, key, value)
    db.commit()
    db.refresh(db_obj)

     #registrar en auditoría
    audit = AuditoriaCreate(
        modulo="Campañas-Entidades",
        accion="MODIFICAR",
        descripcion=f"Se actualizó campaña-Entidad {db_obj.id_campania}",
        usu_creacion=db_obj.usu_ult_modificacion
    )
    auditoria_crud.create_auditoria(db, audit)

    return db_obj

def delete_campania_entidad(db: Session, id_entidad: int, id_campania: int):
    db_obj = db.query(model.CampaniaEntidad).filter(
        model.CampaniaEntidad.id_entidad == id_entidad,
        model.CampaniaEntidad.id_campania == id_campania
    ).first()
    if not db_obj:
        return None
    db.delete(db_obj)
    db.commit()
    return db_obj


def dar_baja_campania_ent(db: Session, id_campania: int, id_entidad: int, usu_eliminacion: str):
    db_campania_ent = get_campania_entidad(db, id_campania, id_entidad)
    if not db_campania_ent:
        return None

    db_campania_ent.ind_eliminacion = True
    db_campania_ent.usu_eliminacion = usu_eliminacion
    db_campania_ent.fec_eliminacion = datetime.now()

    db.commit()
    db.refresh(db_campania_ent)

    # Registrar en auditoría
    audit = AuditoriaCreate(
        modulo="Campañas-Entidad",
        accion="ELIMINAR",
        descripcion=f"Se dio de baja la campaña-ent {db_campania_ent.nom_campania}",
        usu_creacion=usu_eliminacion
    )
    auditoria_crud.create_auditoria(db, audit)

    return db_campania_ent
