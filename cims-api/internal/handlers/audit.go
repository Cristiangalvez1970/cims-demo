package handlers

import (
	"github.com/gofiber/fiber/v2"
	"github.com/mquest/cims-api/internal/mock"
	"github.com/mquest/cims-api/internal/models"
)

func AuditLog(c *fiber.Ctx) error {
	return models.OK(c, mock.AuditLog, &models.Meta{
		Total: len(mock.AuditLog),
	})
}

func AuditSesiones(c *fiber.Ctx) error {
	return models.OK(c, mock.AuditSesiones, &models.Meta{
		Total: len(mock.AuditSesiones),
	})
}
