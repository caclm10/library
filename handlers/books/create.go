package books

import (
	"go.laravel.com/inertia"
	"go.laravel.com/web"
)

func Create(r *web.Request) *web.Response {
	return inertia.Render("Books/Create", inertia.Props{})
}
