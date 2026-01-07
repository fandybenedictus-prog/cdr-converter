# Build Stage for Frontend
FROM node:18-alpine as build-frontend
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ .
RUN npm run build

# Runtime Stage for Backend
FROM python:3.10-slim

# Install Inkscape and dependencies
RUN apt-get update && apt-get install -y \
    inkscape \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy Backend requirements and install
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt gunicorn

# Copy Backend Code
COPY backend/ .

# Copy Frontend Build Result
COPY --from=build-frontend /app/frontend/dist ./static_frontend

# Set Environment Variables
ENV FLASK_APP=app.py
ENV PORT=8080
# Explicitly set Inkscape path for Linux (standard location after apt-get)
ENV INKSCAPE_PATH=/usr/bin/inkscape

CMD ["gunicorn", "--bind", "0.0.0.0:8080", "app:app"]
