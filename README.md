# proyecto-final-docker
Proyecto Final Docker usando una Aplicación web para la gestión de audios, desarrollada con **FastAPI**, **MongoDB**, **PostgreSQL** y **Angular 14**, desplegada con Docker Compose.

---

## Tecnologías utilizadas

- Backend: FastAPI (Python 3.11+)
- Base de datos: MongoDB (para almacenamiento de audios y metadatos)
- PostgreSQL (para datos relacionales)
- Frontend: Angular 14
- Docker y Docker Compose
- Autenticación: doble factor con TOTP
- Librerías principales: SQLAlchemy, Pydantic, Uvicorn, Whisper (para audios), PrimeNG

---

## Requisitos previos

- Docker (versión 20.x)
- Docker Compose (versión 2.x)
- Node.js 18 (para Angular 14)
- Python 3.11+
- npm o yarn

---

## Acceso al sistema

Abrir el navegador e ingresar a:

http://localhost:80


- Credenciales:

USUARIO: RCHAVEZ

CLAVE: admin123

Autenticación de doble factor: ir a https://totp.danhersam.com/
 y obtener el código de 6 dígitos.

## Uso del sistema

Una vez logueado, dirigirse al menú:

Gestión > Gestión de audios


Para subir un audio manual:

Hacer clic en el botón "Subir Audio Manual"

Seleccionar:

Agente

Fecha de grabación

Archivo de audio

Pulsar "Subir Archivos" para cargarlo al sistema

- Variables de entorno

Configurar los datos de conexión a las bases de datos en los archivos .env o en el docker-compose correspondiente.

Ejemplo para POSTGRES:

- POSTGRES_USER=postgres
- POSTGRES_PASSWORD=postgres
- POSTGRES_DB=bd_callcenter

Ejemplo para MongoDB:

- MONGO_USER=root
- MONGO_PASS=123456
- MONGO_DB=db_callcenter