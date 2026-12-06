package settings

import (
	"go.laravel.com/inertia"
	"go.laravel.com/web"
)

func Appearance(r *web.Request) *web.Response {
	return inertia.Render("Settings/Appearance", inertia.Props{})
}
