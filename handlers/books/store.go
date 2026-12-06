package books

import (
	"log/slog"

	"go.laravel.com/model"
	"go.laravel.com/storage"
	"go.laravel.com/web"

	"app/models"
	"app/rules"
	"app/support/flash"
)

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[StoreBookRequest]()

	if err != nil {
		return web.Fail(err)
	}

	user := models.CurrentUser(r)

	if form.ISBN != nil {
		isbn := rules.NormalizeISBN(*form.ISBN)
		form.ISBN = &isbn
	}

	book := models.Book{
		UserID:      user.ID,
		Title:       form.Title,
		Author:      form.Author,
		ISBN:        form.ISBN,
		Description: form.Description,
		TotalPages:  form.TotalPages,
		CurrentPage: form.CurrentPage,
		Status:      form.Status,
		IsFavorite:  form.IsFavorite,
	}

	disk := storage.Use("public")

	if form.Cover != nil {
		path, err := form.Cover.Store(
			r,
			disk,
			"book-covers",
		)

		if err != nil {
			return web.Fail(err)
		}

		book.Cover = &path
	}

	if err := model.Create(r, &book); err != nil {
		if book.Cover != nil {
			if cleanupErr := disk.Delete(r, *book.Cover); cleanupErr != nil {
				slog.ErrorContext(
					r,
					"Failed to clean up book cover",
					"error", cleanupErr,
				)
			}
		}

		return web.Fail(err)
	}

	flash.Success(r, "Book added successfully.")

	return web.RedirectRoute("books.index")
}
