# Imagen base oficial de Python
FROM python:3.11-slim

# Evitar bloqueos de Debian
ENV DEBIAN_FRONTEND=noninteractive

# Instalar FFmpeg y dependencias necesarias
RUN apt-get update && \
    apt-get install -y ffmpeg git && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Crear directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar archivo de dependencias
COPY requirements.txt .

# Instalar dependencias sin usar cache
RUN pip install --no-cache-dir -r requirements.txt

# Copiar todo el contenido de la carpeta app al WORKDIR
COPY app/ .  

# Exponer el puerto
EXPOSE 8000

# Ejecutar FastAPI con uvicorn
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
