
from .perfil_schema import PerfilBase, PerfilCreate, PerfilUpdate, PerfilOut
from .usuario_schema import UsuarioBase, UsuarioCreate, UsuarioUpdate, UsuarioOut, CoberturaUpdate
from .entidad_schema import EntidadBase, EntidadCreate, EntidadUpdate, EntidadOut, EntidadOutDetalle, EntidadDarBaja
from .campania_schema import CampaniaBase, CampaniaCreate, CampaniaUpdate, CampaniaOut, CampaniaDarBaja


from .agente_schema import AgenteBase, AgenteCreate, AgenteUpdate, AgenteOut
from .audio_schema import AudioBase, AudioCreate, AudioUpdate
from .estado_schema import EstadoBase, EstadoOut

from .campania_entidad_schema import CampaniaEntidadBase, CampaniaEntidadCreate, CampaniaEntidadUpdate, CampaniaEntidadOut,CampaniaEntidadOutDetalle, CampaniaEntidadDarBaja
from .auditoria_schema import AuditoriaBase, AuditoriaCreate, AuditoriaResponse