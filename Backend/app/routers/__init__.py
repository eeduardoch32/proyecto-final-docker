from .perfil_router import router as perfil_router
from .usuario_router import router as usuario_router
from .entidad_router import router as entidad_router
from .campania_router import router as campania_router


from .agente_router import router as agente_router
from .audio_router import router as audio_router
from .campania_entidad_router import router as campania_entidad_router
from .auth_router import auth_router as auth_router
from .auditoria_router import router as auditoria_router


__all__ = [
    "perfil_router",
    "usuario_router",
    "entidad_router",
    "campania_router",
    "agente_router",
    "audio_router",
    "auth_router",
    "campania_entidad_router",
    "auditoria_router"   
]

