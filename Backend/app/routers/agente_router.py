from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import crud.agente_crud as crud_agente
import schemas.agente_schema as sc
from database import get_db


router = APIRouter(prefix="/agentes", tags=["Agentes"])

@router.post("/", response_model=sc.AgenteOut)
def crear_agente(agent: sc.AgenteCreate, db: Session = Depends(get_db)):
    return crud_agente.create_agente(db, agent)

@router.get("/", response_model=list[sc.AgenteOut])
def listar_agentes(db: Session = Depends(get_db)):
    return crud_agente.get_agentes(db)

@router.get("/{id_agente}", response_model=sc.AgenteOut)
def obtener_agente(id_agente: int, db: Session = Depends(get_db)):
    db_agente = crud_agente.get_agente(db, id_agente)
    if not db_agente:
        raise HTTPException(404, "Agente no encontrado")
    return db_agente

@router.put("/{id_agente}", response_model=sc.AgenteOut)
def actualizar_agente(id_agente: int, agent: sc.AgenteUpdate, db: Session = Depends(get_db)):
    updated = crud_agente.update_agente(db, id_agente, agent)
    if not updated:
        raise HTTPException(404, "Agente no encontrado")
    return updated

@router.delete("/{id_agente}")
def eliminar_agente(id_agente: int, db: Session = Depends(get_db)):
    deleted = crud_agente.delete_agente(db, id_agente)
    if not deleted:
        raise HTTPException(404, "Agente no encontrado")
    return {"mensaje": "Agente eliminado"}
