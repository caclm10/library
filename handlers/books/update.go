package books

import (
	"log/slog"

	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/storage"
	"go.laravel.com/web"

	"app/models"
	"app/rules"
	"app/support/flash"
)

func Update(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	book, err := model.Query[models.Book]().
		WhereEq("user_id", user.ID).
		FromRoute(r, "book")

	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[UpdateBookRequest]()

	if err != nil {
		return web.Fail(err)
	}

	if form.Cover != nil && form.RemoveCover {
		return web.Invalid(
			"cover",
			"Cannot replace and remove the cover at the same time.",
		)
	}

	if form.Status == models.BookStatusToRead &&
		form.CurrentPage != 0 {
		return web.Invalid(
			"current_page",
			"A book marked as To Read must start at page zero.",
		)
	}

	if form.Status == models.BookStatusCompleted &&
		form.CurrentPage != form.TotalPages {
		return web.Invalid(
			"current_page",
			"A completed book must have all pages read.",
		)
	}

	if form.ISBN != nil {
		isbn := rules.NormalizeISBN(*form.ISBN)
		form.ISBN = &isbn
	}

	disk := storage.Use("public")

	oldCover := book.Cover
	newCover := book.Cover

	var uploadedCover *string

	// Upload replacement cover.
	if form.Cover != nil {
		path, err := form.Cover.Store(
			r,
			disk,
			"book-covers",
		)

		if err != nil {
			return web.Fail(err)
		}

		uploadedCover = &path
		newCover = &path
	}

	// Remove existing cover.
	if form.RemoveCover {
		newCover = nil
	}

	// Update database.
	err = model.Update(r, &book, db.Values{
		"title":        form.Title,
		"author":       form.Author,
		"isbn":         form.ISBN,
		"description":  form.Description,
		"total_pages":  form.TotalPages,
		"current_page": form.CurrentPage,
		"status":       form.Status,
		"is_favorite":  form.IsFavorite,
		"cover":        newCover,
	})

	if err != nil {
		// Clean up newly uploaded cover if update fails.
		if uploadedCover != nil {
			if cleanupErr := disk.Delete(
				r,
				*uploadedCover,
			); cleanupErr != nil {
				slog.ErrorContext(
					r,
					"Failed to clean up uploaded cover",
					"error", cleanupErr,
				)
			}
		}

		return web.Fail(err)
	}

	// Delete previous cover only after successful update.
	if oldCover != nil &&
		(form.RemoveCover || uploadedCover != nil) {

		if cleanupErr := disk.Delete(
			r,
			*oldCover,
		); cleanupErr != nil {
			slog.ErrorContext(
				r,
				"Failed to delete previous cover",
				"error", cleanupErr,
			)
		}
	}

	flash.Success(r, "Book updated successfully.")

	return web.RedirectRoute(
		"books.show",
		"book",
		&book,
	)
}
