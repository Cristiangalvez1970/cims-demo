package handlers

import (
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/mquest/cims-api/internal/models"
)

func Health(c *fiber.Ctx) error {
	return models.OK(c, fiber.Map{
		"status":    "ok",
		"version":   "1.0.0-demo",
		"timestamp": time.Now().Format(time.RFC3339),
	})
}
