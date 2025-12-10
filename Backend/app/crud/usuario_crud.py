from sqlalchemy.orm import Session
import models.usuario_model as models
import schemas

def get_usuarios(db: Session):
    return db.query(models.Usuario).all()

def get_usuario(db: Session, id_usuario: int):
    return db.query(models.Usuario).filter(models.Usuario.id_usuario == id_usuario).first()

def create_usuario(db: Session, usuario: schemas.UsuarioCreate):
    db_usuario = models.Usuario(**usuario.dict())
    db.add(db_usuario)
    db.commit()
    db.refresh(db_usuario)
    return db_usuario

def update_usuario(db: Session, id_usuario: int, usuario: schemas.UsuarioUpdate):
    db_usuario = get_usuario(db, id_usuario)
    if not db_usuario:
        return None
    for key, value in usuario.dict().items():
        setattr(db_usuario, key, value)
    db.commit()
    db.refresh(db_usuario)
    return db_usuario

def delete_usuario(db: Session, id_usuario: int):
    db_usuario = get_usuario(db, id_usuario)
    if not db_usuario:
        return None
    db.delete(db_usuario)
    db.commit()
    return db_usuario



def get_usuario_by_username(db: Session, username: str):
    return db.query(models.Usuario).filter(models.Usuario.username == username).first()


# 🔹 Método nuevo para actualizar solo cobertura
def update_cobertura(db: Session, id_usuario: int, cobertura: schemas.CoberturaUpdate):
    db_usuario = get_usuario(db, id_usuario)
    if not db_usuario:
        return None
    if cobertura.fec_inicio is not None:
        db_usuario.fec_inicio = cobertura.fec_inicio
    if cobertura.fec_fin is not None:
        db_usuario.fec_fin = cobertura.fec_fin
    db.commit()
    db.refresh(db_usuario)
    return db_usuario
