package books

import (
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/rules"
)

type UpdateBookRequest struct {
	Title       string            `json:"title"`
	Author      string            `json:"author"`
	ISBN        *string           `json:"isbn"`
	Description *string           `json:"description"`
	TotalPages  int               `json:"total_pages"`
	CurrentPage int               `json:"current_page"`
	Status      models.BookStatus `json:"status"`
	IsFavorite  bool              `json:"is_favorite"`
	Cover       *web.Upload       `json:"cover"`
	RemoveCover bool              `json:"remove_cover"`
}

func (f *UpdateBookRequest) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(
			&f.Title,
			rule.Required,
			rule.Max(255),
		),
		rule.Field(
			&f.Author,
			rule.Required,
			rule.Max(255),
		),
		rule.Field(
			&f.ISBN,
			rules.ISBN{},
		).Label("ISBN"),
		rule.Field(&f.Description),
		rule.Field(
			&f.TotalPages,
			rule.Required,
			rule.Min(1),
		),
		rule.Field(
			&f.CurrentPage,
			rule.Required,
			rule.Min(0),
			rule.LTE(&f.TotalPages),
		),
		rule.Field(
			&f.Status,
			rule.Required,
			rule.In(
				models.BookStatusToRead,
				models.BookStatusReading,
				models.BookStatusCompleted,
			),
		),
		rule.Field(&f.IsFavorite),
		rule.Field(
			&f.Cover,
			rule.Image,
			rule.Mimes("jpg", "jpeg", "png", "webp"),
			rule.Max(2048),
		).Label("Book cover"),
		rule.Field(&f.RemoveCover),
	)
}
