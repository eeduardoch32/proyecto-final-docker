from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import crud.campania_crud as crud_campania
import schemas.campania_schema as sc
from database import get_db


router = APIRouter(prefix="/campanias", tags=["Campanias"])

@router.get("/", response_model=list[sc.CampaniaOut])
def listar_campanias(db: Session = Depends(get_db)):
    return crud_campania.get_campanias(db)

@router.get("/{id_campania}", response_model=sc.CampaniaOut)
def obtener_campania(id_campania: int, db: Session = Depends(get_db)):
    db_campania = crud_campania.get_campania(db, id_campania)
    if not db_campania:
        raise HTTPException(404, "Compañia no encontrado")
    return db_campania


@router.post("/", response_model=sc.CampaniaOut)
def crear_campania(entidad: sc.CampaniaCreate, db: Session = Depends(get_db)):
    return crud_campania.create_campania(db, entidad)


@router.put("/{id_campania}", response_model=sc.CampaniaOut)
def actualizar_campania(id_campania: int, campania: sc.CampaniaUpdate, db: Session = Depends(get_db)):
    updated = crud_campania.update_campania(db, id_campania, campania)
    if not updated:
        raise HTTPException(404, "Compañia no encontrado")
    return updated

@router.delete("/{id_campania}")
def eliminar_campania(id_campania: int, db: Session = Depends(get_db)):
    deleted = crud_campania.delete_campania(db, id_campania)
    if not deleted:
        raise HTTPException(404, "Campaña no encontrado")
    return {"mensaje": "Campaña eliminado"}


@router.patch("/{id_campania}", response_model=sc.CampaniaOut)
def dar_baja_campania(id_campania: int, data: sc.CampaniaDarBaja, db: Session = Depends(get_db)):
    """
    Da de baja una campaña (baja lógica).
    Marca ind_eliminacion=True, registra usuario y fecha.
    """
    baja = crud_campania.dar_baja_campania(db, id_campania, data.usu_eliminacion)
    if not baja:
        raise HTTPException(status_code=404, detail="Campaña no encontrada")
    return baja
