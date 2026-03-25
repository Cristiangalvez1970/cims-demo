package main

import (
	"log/slog"
	"os"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/recover"
	"github.com/mquest/cims-api/internal/handlers"
	"github.com/mquest/cims-api/internal/middleware"
	"github.com/mquest/cims-api/internal/models"
)

func getEnv(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}

func main() {
	port    := getEnv("PORT",      "8080")
	env     := getEnv("ENV",       "development")
	version := getEnv("VERSION",   "1.0.0-demo")
	_        = getEnv("LOG_LEVEL", "info") // reservado para futuro logger configurable

	app := fiber.New(fiber.Config{
		AppName: "CIMS API " + version,
		ErrorHandler: func(c *fiber.Ctx, err error) error {
			code := fiber.StatusInternalServerError
			if e, ok := err.(*fiber.Error); ok {
				code = e.Code
			}
			return models.Fail(c, code, "INTERNAL_ERROR", err.Error())
		},
	})

	// Middlewares: cors → logger → recover
	app.Use(middleware.NewCORS())
	app.Use(middleware.Logger())
	app.Use(recover.New())

	// Rutas
	api := app.Group("/api")
	api.Get("/health", handlers.Health)
	api.Get("/dashboard/kpis", handlers.DashboardKPIs)
	api.Get("/dashboard/alertas-recientes", handlers.DashboardAlertasRecientes)
	api.Get("/dashboard/actividad-semanal", handlers.DashboardActividadSemanal)
	api.Get("/alertas", handlers.Alertas)
	api.Get("/dispositivos", handlers.Dispositivos)
	api.Get("/dispositivos/:imei", handlers.DispositivoByImei)
	api.Get("/penales", handlers.Penales)
	api.Get("/penales/:id", handlers.PenalByID)
	api.Get("/intel/lista-gris", handlers.IntelListaGris)
	api.Get("/intel/contactos-red", handlers.IntelContactosRed)
	api.Get("/rbac/roles", handlers.RBACRoles)
	api.Get("/rbac/permisos", handlers.RBACPermisos)
	api.Get("/rbac/usuarios", handlers.RBACUsuarios)
	api.Get("/audit/log", handlers.AuditLog)
	api.Get("/audit/sesiones", handlers.AuditSesiones)

	// 404 catch-all
	app.Use(func(c *fiber.Ctx) error {
		return models.Fail(c, fiber.StatusNotFound, "NOT_FOUND", "endpoint no existe")
	})

	slog.Info("CIMS API iniciando", "port", port, "env", env, "version", version)

	if err := app.Listen(":" + port); err != nil {
		slog.Error("error al iniciar servidor", "error", err)
		os.Exit(1)
	}
}
