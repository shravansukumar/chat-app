FROM python:3.10-slim

#For seeing logs
ENV PYTHONUNBUFFERED=1 

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    curl \
    nodejs \
    npm \
    git \
    && rm -rf /var/lib/apt/lists/*

# BACKEND: copy dependency list first (cache optimization)
COPY api/requirements.txt api/requirements.txt
RUN pip install --no-cache-dir -r api/requirements.txt

# ---------- Frontend ----------
COPY frontend/package*.json frontend/
RUN cd frontend && npm install

COPY . .

# Expose both the ports for Backend and Frontend
EXPOSE 8000 
EXPOSE 5173

# Start both services
CMD ["sh", "./start.sh"]
