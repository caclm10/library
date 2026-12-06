package models

import "time"

type BookStatus string

const (
	BookStatusToRead    BookStatus = "to_read"
	BookStatusReading   BookStatus = "reading"
	BookStatusCompleted BookStatus = "completed"
)

type Book struct {
	ID          int64      `json:"id"`
	UserID      int64      `json:"user_id"`
	Title       string     `json:"title"`
	Author      string     `json:"author"`
	ISBN        *string    `json:"isbn"`
	Cover       *string    `json:"cover"`
	Description *string    `json:"description"`
	TotalPages  int        `json:"total_pages"`
	CurrentPage int        `json:"current_page" db:",default"`
	Status      BookStatus `json:"status" db:",default"`
	IsFavorite  bool       `json:"is_favorite" db:",default"`
	CreatedAt   time.Time  `json:"created_at"`
	UpdatedAt   time.Time  `json:"updated_at"`

	User *User `json:"user,omitzero" model:"belongs_to"`
}

func (b Book) Progress() float64 {
	if b.TotalPages <= 0 {
		return 0
	}

	return float64(b.CurrentPage) / float64(b.TotalPages) * 100
}
