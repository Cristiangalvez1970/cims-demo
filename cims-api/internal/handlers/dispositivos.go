package handlers

import (
	"strconv"

	"github.com/gofiber/fiber/v2"
	"github.com/mquest/cims-api/internal/mock"
	"github.com/mquest/cims-api/internal/models"
)

func Dispositivos(c *fiber.Ctx) error {
	lista := c.Query("lista")
	limit := 20
	if l := c.Query("limit"); l != "" {
		if n, err := strconv.Atoi(l); err == nil && n > 0 {
			limit = n
		}
	}

	result := make([]map[string]any, 0, len(mock.Dispositivos))
	for _, d := range mock.Dispositivos {
		if lista == "" || d["lista"] == lista {
			result = append(result, d)
		}
	}

	if limit < len(result) {
		result = result[:limit]
	}

	return models.OK(c, result, &models.Meta{
		Total: len(result),
	})
}

func DispositivoByImei(c *fiber.Ctx) error {
	imei := c.Params("imei")
	for _, d := range mock.Dispositivos {
		if d["imei"] == imei {
			return models.OK(c, d)
		}
	}
	return models.Fail(c, fiber.StatusNotFound, "NOT_FOUND", "dispositivo no encontrado")
}
