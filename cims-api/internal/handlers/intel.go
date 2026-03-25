package handlers

import (
	"github.com/gofiber/fiber/v2"
	"github.com/mquest/cims-api/internal/mock"
	"github.com/mquest/cims-api/internal/models"
)

func IntelListaGris(c *fiber.Ctx) error {
	return models.OK(c, mock.IntelListaGris, &models.Meta{
		Total: len(mock.IntelListaGris),
	})
}

func IntelContactosRed(c *fiber.Ctx) error {
	return models.OK(c, mock.IntelContactosRed, &models.Meta{
		Total: len(mock.IntelContactosRed),
	})
}
