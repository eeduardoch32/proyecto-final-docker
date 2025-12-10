from sqlalchemy.orm import Session
import models.audio_model as models
import schemas

def get_audios(db: Session):
    return db.query(models.Audio).all()

def get_audio(db: Session, id_audio: int):
    return db.query(models.Audio).filter(models.Audio.id_audio == id_audio).first()

def create_audio(db: Session, audio: schemas.AudioCreate):
    db_audio = models.Audio(**audio.dict())
    db.add(db_audio)
    db.commit()
    db.refresh(db_audio)
    return db_audio

def update_audio(db: Session, id_audio: int, audio: schemas.AudioUpdate):
    db_audio = get_audio(db, id_audio)
    if not db_audio:
        return None
    for key, value in audio.dict().items():
        setattr(db_audio, key, value)
    db.commit()
    db.refresh(db_audio)
    return db_audio

def delete_audio(db: Session, id_audio: int):
    db_audio = get_audio(db, id_audio)
    if not db_audio:
        return None
    db.delete(db_audio)
    db.commit()
    return db_audio


def soft_delete_audio(db, id_audio: int):
    audio = db.query(models.Audio).filter(models.Audio.id_audio == id_audio).first()
    if audio:
        audio.id_estado = 6
        db.commit()
        db.refresh(audio)
        return audio
    return None