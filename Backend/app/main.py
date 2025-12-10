from fastapi import FastAPI
from routers import (
    perfil_router,
    usuario_router,
    entidad_router,
    campania_router,
    campania_entidad_router,
    agente_router,
    audio_router,
    auth_router,
    auditoria_router
)


from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os


app = FastAPI(
    title="API de Cliente",
    description="API para gestión de clientes, agentes, llamadas, audios y CRM",
    version="1.0.0",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost"],  # URL del contenedor frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



# Registrar los routers
app.include_router(auth_router, tags=["Autenticación"])
#app.include_router(cliente_router, prefix="/clientes", tags=["Clientes"])
app.include_router(perfil_router, tags=["Perfiles"])
app.include_router(usuario_router, tags=["Usuarios"])
app.include_router(entidad_router, tags=["Entidades"])
app.include_router(campania_router, tags=["Campanias"])
app.include_router(campania_entidad_router,  tags=["Campanias-Entidades"])
app.include_router(auditoria_router, tags=["Auditorias"])
app.include_router(agente_router,  tags=["Agentes"])
app.include_router(audio_router, tags=["Audios"])


# Ruta raíz (opcional)
@app.get("/")
def root():
    return {"message": "API funcionando correctamente"}


#print("Directorio actual:", os.getcwd())
#print("Existe static/transcripciones?", os.path.exists("static/transcripciones"))
