# CIMS Demo · cims-demo.mquest.cl

Demo operacional del sistema CIMS (Cellular Intelligence & Monitoring System)
para presentación al Poder Judicial de Chile.
Datos 100% ficticios.

## Stack
- Frontend: React 18 + Vite 5 + TanStack Router + ECharts + Leaflet
- Backend:  Go 1.22 + Fiber v2
- Infra:    Docker + Nginx

## Desarrollo local

```bash
# Frontend (http://localhost:5173)
cd cims-frontend && npm install && npm run dev

# API (http://localhost:8080)
cd cims-api && go run ./cmd/server

# Todo con Docker
docker compose up --build
# Frontend en http://localhost:3000
# API en http://localhost:8080
```

## Producción

```bash
docker compose -f docker-compose.prod.yml up --build -d
```

## Módulos implementados
- Dashboard general (KPIs + gráficos ECharts)
- Alertas IA (tabla filtrable + modales de acción)
- Dispositivos IMEI/IMSI (lista negra/gris/blanca)
- Penales (grid + mapa Leaflet con 9 recintos reales)
- Inteligencia (lista gris + red de contactos)
- Control de accesos RBAC (roles + matriz permisos)
- Auditoría y logs (log estructurado + sesiones)

## URLs producción
- Frontend: https://cims-demo.mquest.cl
- API:      https://api.cims-demo.mquest.cl
