package books

import (
	"log/slog"

	"go.laravel.com/model"
	"go.laravel.com/storage"
	"go.laravel.com/web"

	"app/models"
	"app/support/flash"
)

func Destroy(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	book, err := model.Query[models.Book]().
		WhereEq("user_id", user.ID).
		FromRoute(r, "book")

	if err != nil {
		return web.Fail(err)
	}

	if err := model.Delete(r, &book); err != nil {
		return web.Fail(err)
	}

	if book.Cover != nil {
		disk := storage.Use("public")

		if err := disk.Delete(r, *book.Cover); err != nil {
			slog.ErrorContext(
				r,
				"Failed to delete book cover",
				"book_id", book.ID,
				"cover", *book.Cover,
				"error", err,
			)
		}
	}

	flash.Success(r, "Book deleted successfully.")

	return web.RedirectRoute("books.index")
}
