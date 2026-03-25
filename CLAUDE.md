# CIMS Demo · cims-demo.mquest.cl

## Contexto del proyecto
Demo operacional para presentar el sistema CIMS (Cellular Intelligence & Monitoring System)
al Poder Judicial de Chile. Datos 100% ficticios. Stack: React + Vite (frontend) · Go + Fiber (API).

## Stack y versiones exactas
- Node 20 LTS · React 18 · Vite 5 · TypeScript 5
- TanStack Router v1 (file-based routing)
- TanStack Table v8
- shadcn/ui (New York theme · neutral base color)
- Tailwind CSS v4
- Zustand v5 (estado global)
- ECharts v5 (gráficos)
- Leaflet v1.9 (mapa de penales)
- Go 1.22 · Fiber v2 · Air (hot reload)

## Design tokens (NUNCA hardcodear colores)
--navy:   #0F2D5C   (sidebar, headers primarios)
--gold:   #F5A623   (acento, items activos sidebar)
--bg:     #f0f2f6   (fondo general)
--danger: #dc2626
--warning:#d97706
--success:#16a34a
--info:   #185FA5

Archivo maestro: src/styles/tokens.css — todos los componentes importan de aquí.

## Estructura de archivos: NO crear archivos fuera de esta estructura
cims-frontend/src/
  components/    ← UI reutilizable (Sidebar, Topbar, DataTable, KpiCard, Modal, Badge, RiskBar)
  pages/         ← una carpeta por módulo, index.tsx por página
  store/         ← useAppStore.ts (Zustand: navegación, usuario activo, modales)
  mock/          ← data.ts (todos los datos ficticios centralizados aquí)
  styles/        ← tokens.css + index.css
  lib/           ← utils.ts (formatters, helpers)

cims-api/
  cmd/server/    ← main.go
  internal/handlers/   ← un archivo .go por recurso
  internal/middleware/ ← auth.go · rbac.go · logger.go · cors.go
  internal/mock/       ← data.go (mismos datos que el frontend, en Go)
  internal/models/     ← structs compartidos

## Convenciones de código

### React / TypeScript
- Componentes: PascalCase, named exports, props tipadas con interface
- Hooks custom en src/hooks/useXxx.ts
- NO usar useState para estado global → Zustand
- Imports siempre con alias @/ (configurado en vite.config.ts)
- Cada página exporta su propio <PageHeader> con breadcrumb

### Go
- Handlers retornan siempre: { data, meta, error } — nunca respuesta plana
- Errors con código semántico: UNAUTHORIZED, NOT_FOUND, FORBIDDEN
- Middleware chain: cors → rateLimit → auth → rbac → handler
- Logs estructurados con slog (stdlib Go 1.22)

## Fase 1 — Esqueleto (ESTO ES LO QUE CONSTRUIMOS AHORA)
1. Frontend: shell completo con Sidebar colapsable + Topbar + Router
2. Sidebar con todos los grupos/items navegables y estado activo
3. 8 páginas como placeholders (solo título + descripción)
4. Mock data centralizado en src/mock/data.ts
5. API Go: servidor con CORS + health endpoint + 2 endpoints mock
6. Docker Compose que levanta ambos servicios

## Fase 1 NO incluye (dejar para fase 2)
- Autenticación real (Keycloak) → usar mock user hardcodeado
- Base de datos real → todo desde mock/data.ts y mock/data.go  
- Charts reales → placeholders con div coloreado
- Mapa Leaflet → placeholder

## URLs de desarrollo
- Frontend: http://localhost:5173
- API:      http://localhost:8080
- API health: GET /api/health → { status: "ok", version: "1.0.0-demo" }

## Comandos de arranque
Frontend: cd cims-frontend && npm install && npm run dev
API:      cd cims-api && air  (o: go run ./cmd/server)
Todo:     docker compose up --build
```

---

## Orden de ejecución para Claude Code

Le das estas instrucciones en **3 prompts separados**, en este orden:

**Prompt 1 — Scaffolding:**
```
Lee CLAUDE.md. Crea el scaffolding completo de fase 1:
- cims-frontend/ con Vite + React + TS + Tailwind + shadcn/ui configurados
- cims-api/ con Go + Fiber inicializado
- docker-compose.yml raíz
- src/styles/tokens.css con todos los design tokens
- src/mock/data.ts con los datos ficticios del demo
No implementes páginas aún, solo la estructura de carpetas y configuración.
```

**Prompt 2 — Layout shell:**
```
Implementa el layout shell completo:
- src/components/Sidebar.tsx con los 3 grupos colapsables y todos los nav-items
- src/components/Topbar.tsx con breadcrumb y badges
- src/store/useAppStore.ts con Zustand (currentPage, sidebarOpen, user mock)
- App.tsx con TanStack Router y outlet
- Las 8 páginas como placeholders que renderizan su nombre
El sidebar debe ser funcionalmente idéntico al diseño del demo (mismo color navy,
gold para activos, colapso a 52px con solo iconos).
```

**Prompt 3 — API base:**
```
Implementa el servidor Go base:
- main.go con Fiber, CORS configurado para localhost:5173 y cims-demo.mquest.cl
- middleware/logger.go con slog structured logging
- middleware/cors.go
- handlers/health.go → GET /api/health
- handlers/dashboard.go → GET /api/dashboard/kpis (retorna mock data)
- mock/data.go con los KPIs del dashboard
Asegúrate que docker compose up levante ambos servicios sin errores.