package handlers

import (
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/mquest/cims-api/internal/mock"
	"github.com/mquest/cims-api/internal/models"
)

func DashboardKPIs(c *fiber.Ctx) error {
	return models.OK(c, mock.KPIs, &models.Meta{
		UpdatedAt: time.Now().Format(time.RFC3339),
	})
}

func DashboardAlertasRecientes(c *fiber.Ctx) error {
	limit := 3
	if limit > len(mock.Alertas) {
		limit = len(mock.Alertas)
	}
	return models.OK(c, mock.Alertas[:limit], &models.Meta{
		Total: limit,
	})
}

func DashboardActividadSemanal(c *fiber.Ctx) error {
	data := []map[string]any{
		{"dia": "Lun", "llamadas": 1240, "datos": 310, "evasion": 12},
		{"dia": "Mar", "llamadas": 980, "datos": 280, "evasion": 8},
		{"dia": "Mié", "llamadas": 1410, "datos": 440, "evasion": 19},
		{"dia": "Jue", "llamadas": 1180, "datos": 390, "evasion": 11},
		{"dia": "Vie", "llamadas": 1620, "datos": 520, "evasion": 24},
		{"dia": "Sáb", "llamadas": 890, "datos": 210, "evasion": 7},
		{"dia": "Dom", "llamadas": 1340, "datos": 380, "evasion": 15},
	}
	return models.OK(c, data, &models.Meta{Total: 7})
}
