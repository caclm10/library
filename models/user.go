package models

import (
	"context"
	"time"

	"go.laravel.com/auth"
)

type User struct {
	ID            int64     `json:"id"`
	Name          string    `json:"name"`
	Username      string    `json:"username"`
	Password      string    `json:"-"`
	RememberToken *string   `json:"-"`
	CreatedAt     time.Time `json:"created_at"`
	UpdatedAt     time.Time `json:"updated_at"`
}

func CurrentUser(ctx context.Context) *User {
	return auth.User[User](ctx)
}
