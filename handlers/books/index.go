package books

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Index(r *web.Request) *web.Response {
	return renderLibrary(r, "all")
}

func Favorites(r *web.Request) *web.Response {
	return renderLibrary(r, "favorites")
}

func Reading(r *web.Request) *web.Response {
	return renderLibrary(r, "reading")
}

func ToRead(r *web.Request) *web.Response {
	return renderLibrary(r, "to_read")
}

func Completed(r *web.Request) *web.Response {
	return renderLibrary(r, "completed")
}

func renderLibrary(r *web.Request, category string) *web.Response {
	user := models.CurrentUser(r)

	query := model.Query[models.Book]().
		WhereEq("user_id", user.ID)

	switch category {
	case "favorites":
		query = query.WhereEq("is_favorite", true)

	case "reading":
		query = query.WhereEq("status", models.BookStatusReading)

	case "to_read":
		query = query.WhereEq("status", models.BookStatusToRead)

	case "completed":
		query = query.WhereEq("status", models.BookStatusCompleted)
	}

	books, err := query.
		Latest("created_at").
		Get(r)

	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Books/Index", inertia.Props{
		"books":    books,
		"category": category,
	})
}
