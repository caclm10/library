package settings

import (
	"go.laravel.com/inertia"
	"go.laravel.com/web"
)

func Security(r *web.Request) *web.Response {
	return inertia.Render("Settings/Security", inertia.Props{})
}
