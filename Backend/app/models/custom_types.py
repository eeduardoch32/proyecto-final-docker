from sqlalchemy.types import TypeDecorator, String

class BitBoolean(TypeDecorator):
    impl = String(1)  # Usamos String para representar un solo bit ('0' o '1')
    cache_ok = True   # Evita el warning de SQLAlchemy (seguro para cache)

    def process_bind_param(self, value, dialect):
        if value is None:
            return None
        return '1' if value else '0'

    def process_result_value(self, value, dialect):
        if value is None:
            return None
        return value == '1'
