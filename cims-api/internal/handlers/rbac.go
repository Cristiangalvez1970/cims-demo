package handlers

import (
	"github.com/gofiber/fiber/v2"
	"github.com/mquest/cims-api/internal/mock"
	"github.com/mquest/cims-api/internal/models"
)

func RBACRoles(c *fiber.Ctx) error {
	return models.OK(c, mock.RBACRoles, &models.Meta{
		Total: len(mock.RBACRoles),
	})
}

func RBACPermisos(c *fiber.Ctx) error {
	return models.OK(c, mock.RBACPermisos, &models.Meta{
		Total: len(mock.RBACPermisos),
	})
}

func RBACUsuarios(c *fiber.Ctx) error {
	return models.OK(c, mock.RBACUsuarios, &models.Meta{
		Total: len(mock.RBACUsuarios),
	})
}
