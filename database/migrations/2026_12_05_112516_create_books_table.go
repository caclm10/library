package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createBooksTable(ctx context.Context) error {
	return schema.Create(ctx, "books", func(table *schema.Blueprint) {
		table.ID()

		table.ForeignID("user_id").Constrained().CascadeOnDelete()

		table.String("title")
		table.String("author")
		table.String("isbn").Length(13).Nullable()
		table.String("cover").Nullable()
		table.Text("description").Nullable()

		table.Integer("total_pages")
		table.Integer("current_page").Default(0)

		table.Enum("status", "to_read", "reading", "completed").Default("to_read")

		table.Boolean("is_favorite").Default(false)

		table.Timestamps()

		// Indexes
		table.Index("user_id", "status")
		table.Index("user_id", "isbn")

		// Constraints
		table.Check("books_total_pages_check", "total_pages > 0")
		table.Check(
			"books_current_page_check",
			"current_page >= 0 AND current_page <= total_pages",
		)
	})
}
