import tempfile
import subprocess
import json
import os
from typing import Optional
from datetime import datetime
from pydantic import BaseModel

from fastapi import APIRouter, Depends, HTTPException,  UploadFile, File, Form
from sqlalchemy.orm import Session
import crud.audio_crud as crud_audio
import schemas.audio_schema as sc
from database import get_db
from datetime import datetime
from pymongo import MongoClient
from bson import ObjectId
import gridfs
from models.audio_model import Audio
from pydub import AudioSegment
from io import BytesIO


router = APIRouter(prefix="/audios", tags=["Audios"])



# Conexión MongoDB
MONGO_URI = "mongodb://root:123456@mongo_db:27017/db_callcenter?authSource=admin"
mongo_client = MongoClient(MONGO_URI)

mongo_db = mongo_client["db_callcenter"]  # ← AGREGAR ESTO

fs_audio = gridfs.GridFS(mongo_db, collection="audios")



#mongo_client = MongoClient("mongodb://root:123456@mongo_db:27017/?authSource=admin")
#mongo_db = mongo_client["db_callcenter"]





@router.post("/", response_model=sc.AudioOut)
def crear_audio(a: sc.AudioCreate, db: Session = Depends(get_db)):
    return crud_audio.create_audio(db, a)

@router.get("/", response_model=list[sc.AudioOut])
def listar_audios(db: Session = Depends(get_db)):
    return crud_audio.get_audios(db)

@router.get("/audiosTranscritos", response_model=list[sc.AudioOut])
def audios_transcritos(db: Session = Depends(get_db)):
    return db.query(Audio).filter(Audio.id_estado==4).all()


@router.get("/audiosClasificados", response_model=list[sc.AudioOut])
def get_audios_clasificados(db: Session = Depends(get_db)):
    return db.query(Audio).filter(Audio.id_estado==5).all()


@router.get("/{id_audio}", response_model=sc.AudioOut)
def obtener_audio(id_audio: int, db: Session = Depends(get_db)):
    db_a = crud_audio.get_audio(db, id_audio)
    if not db_a:
        raise HTTPException(404, "Audio no encontrado")
    return db_a

@router.put("/{id_audio}", response_model=sc.AudioOut)
def actualizar_audio(id_audio: int, a: sc.AudioUpdate, db: Session = Depends(get_db)):
    updated = crud_audio.update_audio(db, id_audio, a)
    if not updated:
        raise HTTPException(404, "Audio no encontrado")
    return updated

@router.delete("/{id_audio}")
def eliminar_audio(id_audio: int, db: Session = Depends(get_db)):
    deleted = crud_audio.delete_audio(db, id_audio)
    if not deleted:
        raise HTTPException(404, "Audio no encontrado")
    return {"mensaje": "Audio eliminado"}







def get_audio_duration(filename):
    cmd = [
        "ffprobe",
        "-v", "quiet",
        "-print_format", "json",
        "-show_entries", "format=duration",
        filename
    ]
    result = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    info = json.loads(result.stdout)
    return round(float(info["format"]["duration"]))



@router.post("/upload")
def upload_audio(
    file: UploadFile = File(...),
    usuario: str = Form(...),
    id_agente: int = Form(...),
    fecha_grabacion: datetime = Form(...),
    db: Session = Depends(get_db)
):
    suffix = f".{file.filename.split('.')[-1]}"
    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp_file:
        tmp_file.write(file.file.read())
        tmp_filename = tmp_file.name

    try:
        #obtenemos la duración con ffprobe
        duracion = get_audio_duration(tmp_filename)

        #leemos nuevamente el contenido
        with open(tmp_filename, "rb") as f:
            file_content = f.read()

    finally:
        os.remove(tmp_filename)

    #Guardamos en MongoDB GridFS
    id_mongo = fs_audio.put(
        file_content,
        filename=file.filename,
        contentType=file.content_type,
        metadata={
            "usuario": usuario,
            "duracion": duracion,
            "fecha_grabacion": fecha_grabacion.isoformat(),
            "id_agente": id_agente,
            "observacion": "prueba"
        }
    )

    #Guardamos en PostgreSQL
    nuevo_audio = Audio(
        nombre_archivo=file.filename,
        duracion=duracion,
        formato=file.filename.split(".")[-1],
        id_mongo=str(id_mongo),
        fecha_grabacion=fecha_grabacion,
        id_estado=1,
        id_agente=id_agente

    )
    db.add(nuevo_audio)
    db.commit()
    db.refresh(nuevo_audio)

    return {
        "mensaje": "Audio cargado y pendiente de validación",
        "id_audio": nuevo_audio.id_audio,
        "id_mongo": str(id_mongo),
        "id_estado": 1,
        "duracion_segundos": duracion
    }



# --- Función de validación ---
def validar_audio_binario(file_bytes: bytes, min_duracion: int = 2) -> tuple[bool, str, float | None]:
    """
    Valida un audio en binario:
    - Duración mínima (>= min_duracion segundos)
    - No silencio puro
    Retorna: (es_valido, mensaje, duracion_segundos)
    """
    with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as tmp_file:
        tmp_file.write(file_bytes)
        tmp_filename = tmp_file.name

    try:
        # Duración mínima
        duracion = get_audio_duration(tmp_filename)
        if duracion < min_duracion:
            return False, f"Duración muy corta: {duracion:.2f}s", duracion

        # Silencio (rms = root mean square = volumen promedio)
        audio = AudioSegment.from_file(tmp_filename)
        if audio.rms < 50:  # umbral configurable
            return False, "Audio vacío o silencio puro", duracion

        return True, "OK", duracion

    except Exception as e:
        return False, f"Error al procesar audio: {str(e)}", None

    finally:
        os.remove(tmp_filename)


# --- Endpoint de validación ---
@router.post("/validar/{id_audio}")
def validar_audio(id_audio: int, db: Session = Depends(get_db)):
    """
    Valida un audio ya cargado:
    1. Busca referencia en PostgreSQL
    2. Recupera binario desde MongoDB
    3. Aplica validación (duración, silencio, formato)
    4. Actualiza estado en PostgreSQL
    """
    # 1. Buscar en PostgreSQL
    audio = db.query(Audio).filter(Audio.id_audio == id_audio).first()
    if not audio:
        raise HTTPException(status_code=404, detail="Audio no encontrado")

    if not audio.id_mongo:
        raise HTTPException(status_code=400, detail="El audio no tiene referencia en MongoDB")

    # 2. Recuperar binario desde MongoDB
    try:
        grid_out = fs_audio.get(ObjectId(audio.id_mongo))
        file_bytes = grid_out.read()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al leer audio en MongoDB: {str(e)}")

    # 3. Validar
    valido, motivo, duracion = validar_audio_binario(file_bytes)

    # 4. Actualizar estado
    if not valido:
        audio.id_estado = 2  # Rechazado
        db.commit()
        return {
            "mensaje": f"Audio rechazado: {motivo}",
            "id_estado": 2,
            "duracion_segundos": duracion
        }

    audio.id_estado = 3  # Válido
    db.commit()
    return {
        "mensaje": "Audio validado correctamente",
        "id_estado": 3,
        "duracion_segundos": duracion
    }




from models.audio_model import Audio

def actualizar_estado_audio_por_mongo_id(db: Session, mongo_id: str, nuevo_estado: int):
    audio = db.query(Audio).filter(Audio.id_mongo == mongo_id).first()
    if audio:
        audio.id_estado = nuevo_estado
        db.commit()
    else:
        raise HTTPException(status_code=404, detail="Audio no encontrado en la base de datos SQL.")



class AudioFilterIn(BaseModel):
    id_agente: Optional[int] = 0
    id_estado: Optional[int] = 0
    fecha_inicio: Optional[datetime] = None
    fecha_fin: Optional[datetime] = None



@router.post("/bandeja", response_model=list[sc.AudioOut])
def bandeja(filtro: AudioFilterIn, db: Session = Depends(get_db)):
    query = db.query(Audio)

 # Filtrar por id_agente
    if filtro.id_agente and filtro.id_agente > 0:
        query = query.filter(Audio.id_agente == filtro.id_agente)

    # Filtrar por id_estado
    if filtro.id_estado and filtro.id_estado > 0:
        query = query.filter(Audio.id_estado == filtro.id_estado)

    # Filtrar por fecha
    if filtro.fecha_inicio:
        query = query.filter(Audio.fecha_grabacion >= filtro.fecha_inicio)

    if filtro.fecha_fin:
        query = query.filter(Audio.fecha_grabacion <= filtro.fecha_fin)

    return query.order_by(Audio.fecha_grabacion.desc()).all()

