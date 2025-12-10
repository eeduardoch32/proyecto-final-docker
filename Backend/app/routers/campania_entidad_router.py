from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import crud.campania_entidad_crud as crud
import schemas.campania_entidad_schema as sc
from database import get_db

router = APIRouter(prefix="/campanias-entidades", tags=["Campanias-Entidades"])

@router.get("/", response_model=list[sc.CampaniaEntidadOutDetalle])
def listar_relaciones(db: Session = Depends(get_db)):
    return crud.get_campanias_entidades(db)

@router.post("/", response_model=sc.CampaniaEntidadOut)
def crear_relacion(rel: sc.CampaniaEntidadCreate, db: Session = Depends(get_db)):
    return crud.create_campania_entidad(db, rel)

@router.put("/{id_entidad}/{id_campania}", response_model=sc.CampaniaEntidadOut)
def actualizar_relacion(id_entidad: int, id_campania: int, rel: sc.CampaniaEntidadUpdate, db: Session = Depends(get_db)):
    updated = crud.update_campania_entidad(db, id_entidad, id_campania, rel)
    if not updated:
        raise HTTPException(404, "Relación no encontrada")
    return updated

@router.delete("/{id_entidad}/{id_campania}")
def eliminar_relacion(id_entidad: int, id_campania: int, db: Session = Depends(get_db)):
    deleted = crud.delete_campania_entidad(db, id_entidad, id_campania)
    if not deleted:
        raise HTTPException(404, "Relación no encontrada")
    return {"mensaje": "Relación eliminada"}


@router.patch("/{id_entidad}/{id_campania}", response_model=sc.CampaniaEntidadOut)
def dar_baja_campania_ent(id_entidad: int, id_campania: int, data: sc.CampaniaEntidadDarBaja, db: Session = Depends(get_db)):
    """
    Da de baja una campaña_entidad (baja lógica).
    Marca ind_eliminacion=True, registra usuario y fecha.
    """
    baja = crud.dar_baja_campania_ent(db, id_entidad, id_campania, data.usu_eliminacion)
    if not baja:
        raise HTTPException(status_code=404, detail="Campaña-Entidad no encontrada")
    return baja
