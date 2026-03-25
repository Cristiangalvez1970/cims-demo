package handlers

import (
	"strconv"

	"github.com/gofiber/fiber/v2"
	"github.com/mquest/cims-api/internal/mock"
	"github.com/mquest/cims-api/internal/models"
)

func Alertas(c *fiber.Ctx) error {
	estado := c.Query("estado")
	limit := 20
	if l := c.Query("limit"); l != "" {
		if n, err := strconv.Atoi(l); err == nil && n > 0 {
			limit = n
		}
	}

	result := make([]map[string]any, 0, len(mock.Alertas))
	for _, a := range mock.Alertas {
		if estado == "" || a["estado"] == estado {
			result = append(result, a)
		}
	}

	if limit < len(result) {
		result = result[:limit]
	}

	return models.OK(c, result, &models.Meta{
		Total: len(result),
	})
}
