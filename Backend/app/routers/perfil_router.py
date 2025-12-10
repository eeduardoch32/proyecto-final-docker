from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import crud.perfil_crud as crud_perfil
import schemas.perfil_schema as sc
from database import get_db

router = APIRouter(prefix="/perfiles", tags=["Perfiles"])

@router.post("/", response_model=sc.PerfilOut)
def crear_perfil(a: sc.PerfilCreate, db: Session = Depends(get_db)):
    return crud_perfil.create_perfil(db, a)

@router.get("/", response_model=list[sc.PerfilOut])
def listar_perfiles(db: Session = Depends(get_db)):
    return crud_perfil.get_perfiles(db)

@router.get("/{id_perfil}", response_model=sc.PerfilOut)
def obtener_perfil(id_perfil: int, db: Session = Depends(get_db)):
    db_a = crud_perfil.get_perfil(db, id_perfil)
    if not db_a:
        raise HTTPException(404, "Perfil no encontrado")
    return db_a

@router.put("/{id_perfil}", response_model=sc.PerfilOut)
def actualizar_perfil(id_perfil: int, a: sc.PerfilUpdate, db: Session = Depends(get_db)):
    updated = crud_perfil.update_perfil(db, id_perfil, a)
    if not updated:
        raise HTTPException(404, "Perfil no encontrado")
    return updated

@router.delete("/{id_perfil}")
def eliminar_perfil(id_perfil: int, db: Session = Depends(get_db)):
    deleted = crud_perfil.delete_perfil(db, id_perfil)
    if not deleted:
        raise HTTPException(404, "Perfil no encontrado")
    return {"mensaje": "Perfil eliminado"}
