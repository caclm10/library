package books

import (
	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/support/flash"
)

type UpdateProgressRequest struct {
	CurrentPage int    `json:"current_page"`
	ReturnTo    string `json:"return_to"`
}

func (f *UpdateProgressRequest) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(
			&f.CurrentPage,
			rule.Required,
			rule.Min(0),
		),
		rule.Field(
			&f.ReturnTo,
			rule.In("dashboard", "details"),
		),
	)
}

func UpdateProgress(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	book, err := model.Query[models.Book]().
		WhereEq("user_id", user.ID).
		FromRoute(r, "book")

	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[UpdateProgressRequest]()

	if err != nil {
		return web.Fail(err)
	}

	if form.CurrentPage > book.TotalPages {
		return web.Invalid(
			"current_page",
			"The current page cannot exceed the total pages.",
		)
	}

	status := models.BookStatusReading

	switch {
	case form.CurrentPage == 0:
		status = models.BookStatusToRead
	case form.CurrentPage == book.TotalPages:
		status = models.BookStatusCompleted
	}

	err = model.Update(r, &book, db.Values{
		"current_page": form.CurrentPage,
		"status":       status,
	})

	if err != nil {
		return web.Fail(err)
	}

	flash.Success(r, "Reading progress updated.")

	if form.ReturnTo == "dashboard" {
		return web.RedirectRoute("dashboard")
	}

	return web.RedirectRoute("books.show", "book", &book)
}
