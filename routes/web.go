package routes

import (
	"net/http"

	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	authHandler "app/handlers/auth"
	"app/handlers/books"
	"app/handlers/dashboard"
	"app/handlers/settings"
	"app/handlers/welcome"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", welcome.Show)

	route.Middleware(auth.RedirectIfAuthenticated{}).Group(
		func(route *routing.Router) {
			route.Get("/register", authHandler.Register).Name("register")
			route.Post("/register", authHandler.StoreRegister)

			route.Get("/login", authHandler.Login).Name("login")
			route.Post("/login", authHandler.StoreLogin)
		},
	)

	route.Middleware(auth.Authenticate{}).Group(
		func(route *routing.Router) {
			route.Get("/dashboard", dashboard.Show).Name("dashboard")

			route.Get("/books", books.Index).Name("books.index")
			route.Get("/books/create", books.Create).Name("books.create")
			route.Post("/books", books.Store).Name("books.store")
			route.Get("/books/{book}", books.Show).Name("books.show")
			route.Get("/books/{book}/edit", books.Edit).Name("books.edit")
			route.Patch("/books/{book}", books.Update).Name("books.update")
			route.Delete("/books/{book}", books.Destroy).Name("books.destroy")

			route.Patch("/books/{book}/progress", books.UpdateProgress).Name("books.progress")
			route.Patch("/books/{book}/favorite", books.ToggleFavorite).Name("books.favorite")

			// Library filters
			route.Get("/books/favorites", books.Favorites).Name("books.favorites")
			route.Get("/books/reading", books.Reading).Name("books.reading")
			route.Get("/books/to-read", books.ToRead).Name("books.to-read")
			route.Get("/books/completed", books.Completed).Name("books.completed")

			// Settings
			route.Get("/settings", settings.Index).Name("settings.index")

			route.Get("/settings/profile", settings.Profile).Name("settings.profile")
			route.Patch("/settings/profile", settings.UpdateProfile).Name("settings.profile.update")

			route.Get("/settings/security", settings.Security).Name("settings.security")
			route.Patch("/settings/password", settings.UpdatePassword).Name("settings.password.update")

			route.Get("/settings/appearance", settings.Appearance).Name("settings.appearance")

			// Auth
			route.Post("/logout", authHandler.Logout).Name("logout")
		},
	)

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
