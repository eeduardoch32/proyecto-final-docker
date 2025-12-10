from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from schemas.auditoria_schema import AuditoriaCreate, AuditoriaResponse
from crud import auditoria_crud
from typing import List
import csv
from fastapi.responses import FileResponse
from fastapi.responses import StreamingResponse
import io
import models.auditoria_model as models 

router = APIRouter(
    prefix="/auditorias",
    tags=["Auditorias"]
)

@router.post("/", response_model=AuditoriaResponse)
def crear_auditoria(auditoria: AuditoriaCreate, db: Session = Depends(get_db)):
    return auditoria_crud.create_auditoria(db, auditoria)

@router.get("/", response_model=List[AuditoriaResponse])
def listar_auditorias(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return auditoria_crud.get_auditorias(db, skip=skip, limit=limit)


@router.get("/exportar-csv")
def exportar_auditorias_csv(db: Session = Depends(get_db)):
    auditorias = db.query(models.Auditoria).all()

    # buffer en memoria
    output = io.StringIO()
    writer = csv.writer(output)

    # Encabezados más amigables para el usuario
    writer.writerow([
        "ID Auditoría",
        "Módulo",
        "Acción",
        "Descripción",
        "Usu Creación",
        "Fecha Creación"
    ])

    # Filas
    for a in auditorias:
        writer.writerow([
            a.id_auditoria,
            a.modulo,
            a.accion,
            a.descripcion,
            a.usu_creacion,
            a.fec_creacion
        ])

    output.seek(0)
    return StreamingResponse(
        output,
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=auditorias.csv"}
    )