from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import crud.entidad_crud as crud_entidad
import schemas.entidad_schema as sc
from database import get_db


router = APIRouter(prefix="/entidades", tags=["Entidades"])


@router.get("/", response_model=list[sc.EntidadOutDetalle])
def listar_entidades(db: Session = Depends(get_db)):
    return crud_entidad.get_entidades(db)

@router.get("/{id_entidad}", response_model=sc.EntidadOut)
def obtener_entidad(id_entidad: int, db: Session = Depends(get_db)):
    db_entidad = crud_entidad.get_entidad(db, id_entidad)
    if not db_entidad:
        raise HTTPException(404, "Entidad no encontrado")
    return db_entidad


@router.post("/", response_model=sc.EntidadOut)
def crear_entidad(entidad: sc.EntidadCreate, db: Session = Depends(get_db)):
    return crud_entidad.create_entidad(db, entidad)


@router.put("/{id_entidad}", response_model=sc.EntidadOut)
def actualizar_entidad(id_entidad: int, entidad: sc.EntidadUpdate, db: Session = Depends(get_db)):
    updated = crud_entidad.update_entidad(db, id_entidad, entidad)
    if not updated:
        raise HTTPException(404, "Entidad no encontrado")
    return updated

@router.delete("/{id_entidad}")
def eliminar_entidad(id_entidad: int, db: Session = Depends(get_db)):
    deleted = crud_entidad.delete_entidad(db, id_entidad)
    if not deleted:
        raise HTTPException(404, "Entidad no encontrado")
    return {"mensaje": "Entidad eliminado"}


@router.patch("/{id_entidad}", response_model=sc.EntidadOut)
def dar_baja_entidad(id_entidad: int, data: sc.EntidadDarBaja, db: Session = Depends(get_db)):
    """
    Da de baja una Entidad (baja lógica).
    Marca ind_eliminacion=True, registra usuario y fecha.
    """
    baja = crud_entidad.dar_baja_entidad(db, id_entidad, data.usu_eliminacion)
    if not baja:
        raise HTTPException(status_code=404, detail="Entidad no encontrada")
    return baja
