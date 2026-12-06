package books

import (
	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
	"app/support/flash"
)

func ToggleFavorite(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	book, err := model.Query[models.Book]().
		WhereEq("user_id", user.ID).
		FromRoute(r, "book")

	if err != nil {
		return web.Fail(err)
	}

	isFavorite := !book.IsFavorite

	err = model.Update(r, &book, db.Values{
		"is_favorite": isFavorite,
	})

	if err != nil {
		return web.Fail(err)
	}

	if isFavorite {
		flash.Success(r, "Added to favorites.")
	} else {
		flash.Success(r, "Removed from favorites.")
	}

	return web.RedirectRoute("books.show", "book", &book)
}
