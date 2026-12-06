package settings

import (
	"go.laravel.com/inertia"
	"go.laravel.com/web"
)

func Index(r *web.Request) *web.Response {
	return web.RedirectRoute("settings.profile")
}

func Profile(r *web.Request) *web.Response {
	return inertia.Render("Settings/Profile", inertia.Props{})
}
