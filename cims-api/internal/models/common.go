package models

import "github.com/gofiber/fiber/v2"

// APIResponse es el envelope estándar para todas las respuestas.
type APIResponse[T any] struct {
	Data  T         `json:"data"`
	Meta  *Meta     `json:"meta,omitempty"`
	Error *APIError `json:"error,omitempty"`
}

type Meta struct {
	Total     int    `json:"total,omitempty"`
	Page      int    `json:"page,omitempty"`
	UpdatedAt string `json:"updated_at,omitempty"`
}

type APIError struct {
	Code    string `json:"code"`
	Message string `json:"message"`
}

// OK envía una respuesta 200 con data y meta opcional.
func OK[T any](c *fiber.Ctx, data T, meta ...*Meta) error {
	resp := APIResponse[T]{Data: data}
	if len(meta) > 0 {
		resp.Meta = meta[0]
	}
	return c.JSON(resp)
}

// Fail envía una respuesta de error con código semántico.
func Fail(c *fiber.Ctx, status int, code, msg string) error {
	return c.Status(status).JSON(APIResponse[any]{
		Error: &APIError{Code: code, Message: msg},
	})
}
