package dashboard

import (
	"sort"

	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

type Statistics struct {
	TotalBooks int `json:"total_books"`
	Reading    int `json:"reading"`
	Completed  int `json:"completed"`
	ToRead     int `json:"to_read"`
}

func Show(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	books, err := model.Query[models.Book]().
		WhereEq("user_id", user.ID).
		Latest("created_at").
		Get(r)

	if err != nil {
		return web.Fail(err)
	}

	statistics := Statistics{
		TotalBooks: len(books),
	}

	readingBooks := make([]models.Book, 0)

	for _, book := range books {
		switch book.Status {
		case models.BookStatusReading:
			statistics.Reading++
			readingBooks = append(readingBooks, book)

		case models.BookStatusCompleted:
			statistics.Completed++

		case models.BookStatusToRead:
			statistics.ToRead++
		}
	}

	sort.SliceStable(readingBooks, func(i, j int) bool {
		return readingBooks[i].UpdatedAt.After(
			readingBooks[j].UpdatedAt,
		)
	})

	recentlyAdded := books[:min(len(books), 5)]
	continueReading := readingBooks[:min(len(readingBooks), 3)]

	return inertia.Render("Dashboard", inertia.Props{
		"statistics":       statistics,
		"books":            books,
		"continue_reading": continueReading,
		"recently_added":   recentlyAdded,
	})
}
