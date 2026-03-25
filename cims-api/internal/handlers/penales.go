package handlers

import (
	"github.com/gofiber/fiber/v2"
	"github.com/mquest/cims-api/internal/mock"
	"github.com/mquest/cims-api/internal/models"
)

func Penales(c *fiber.Ctx) error {
	region := c.Query("region")

	result := make([]map[string]any, 0, len(mock.Penales))
	for _, p := range mock.Penales {
		if region == "" || p["region"] == region {
			result = append(result, p)
		}
	}

	return models.OK(c, result, &models.Meta{
		Total: len(result),
	})
}

func PenalByID(c *fiber.Ctx) error {
	id := c.Params("id")
	for _, p := range mock.Penales {
		if p["id"] == id {
			return models.OK(c, p)
		}
	}
	return models.Fail(c, fiber.StatusNotFound, "NOT_FOUND", "penal no encontrado")
}
