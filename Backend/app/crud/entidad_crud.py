from sqlalchemy.orm import Session
import models.entidad_model as models
import schemas
from schemas.auditoria_schema import AuditoriaCreate
from crud import auditoria_crud
from sqlalchemy import select
from models.tipo_documento_model import TipoDocumento
from datetime import datetime

def get_entidades(db: Session):
    stmt = (
        select(
            models.Entidad.id_entidad,
            models.Entidad.id_tipo_documento,
            TipoDocumento.nom_tipo_documento,
            models.Entidad.num_tipo_documento,
            models.Entidad.nombres,
            models.Entidad.apellidos,
            models.Entidad.razon_social,
            models.Entidad.activo,
            models.Entidad.usu_creacion,
            models.Entidad.fec_creacion,
            models.Entidad.ind_eliminacion
        )
        .join(TipoDocumento, TipoDocumento.id_tipo_documento == models.Entidad.id_tipo_documento)
        .where(models.Entidad.ind_eliminacion == False)
      )
    return db.execute(stmt).all()


def get_entidad(db: Session, id_entidad: int):
    return db.query(models.Entidad).filter(models.Entidad.id_entidad == id_entidad).first()

def create_entidad(db: Session, entidad: schemas.EntidadCreate):
   
    db_entidad = models.Entidad(**entidad.dict())
    db.add(db_entidad)
    db.commit()
    db.refresh(db_entidad)

    
    #registrar en auditoría
    if db_entidad.id_tipo_documento == 1:
        nom_entidad = db_entidad.nombres + ' ' + db_entidad.apellidos

    elif db_entidad.id_tipo_documento == 2:
        nom_entidad = db_entidad.razon_social

    audit = AuditoriaCreate(
        modulo="Entidades",
        accion="REGISTRAR",
        descripcion=f"Se creó entidad {nom_entidad}",
        usu_creacion=db_entidad.usu_creacion
    )
    auditoria_crud.create_auditoria(db, audit)

    return db_entidad

def update_entidad(db: Session, id_entidad: int, entidad: schemas.EntidadUpdate):
    db_entidad = get_entidad(db, id_entidad)
    if not db_entidad:
        return None
    for key, value in entidad.dict().items():
        setattr(db_entidad, key, value)
    db.commit()
    db.refresh(db_entidad)

    #registrar en auditoría
    if db_entidad.id_tipo_documento == 1:
        nom_entidad = db_entidad.nombres + ' ' + db_entidad.apellidos

    elif db_entidad.id_tipo_documento == 2:
        nom_entidad = db_entidad.razon_social

    audit = AuditoriaCreate(
        modulo="Entidades",
        accion="MODIFICAR",
        descripcion=f"Se actualizó entidad {nom_entidad}",
        usu_creacion=db_entidad.usu_ult_modificacion
    )
    auditoria_crud.create_auditoria(db, audit)

    return db_entidad

def delete_entidad(db: Session, id_entidad: int):
    db_entidad = get_entidad(db, id_entidad)
    if not db_entidad:
        return None
    db.delete(db_entidad)
    db.commit()
    return db_entidad

def dar_baja_entidad(db: Session, id_entidad: int, usu_eliminacion: str):
    db_entidad = get_entidad(db, id_entidad)
    if not db_entidad:
        return None

    db_entidad.ind_eliminacion = True
    db_entidad.usu_eliminacion = usu_eliminacion
    db_entidad.fec_eliminacion = datetime.now()

    db.commit()
    db.refresh(db_entidad)

    # Registrar en auditoría
    if db_entidad.id_tipo_documento == 1:
        nom_entidad = db_entidad.nombres + ' ' + db_entidad.apellidos

    elif db_entidad.id_tipo_documento == 2:
        nom_entidad = db_entidad.razon_social

    audit = AuditoriaCreate(
        modulo="Entidades",
        accion="ELIMINAR",
        descripcion=f"Se dio de baja la entidad {nom_entidad}",
        usu_creacion=usu_eliminacion
    )
    auditoria_crud.create_auditoria(db, audit)

    return db_entidad
