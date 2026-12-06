package auth

import (
	"errors"
	"strings"

	"go.laravel.com/auth"
	"go.laravel.com/inertia"
	"go.laravel.com/rate"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"
)

type LoginForm struct {
	Username string `json:"username" transform:"lowercase"`
	Password string `json:"password"`
	Remember bool   `json:"remember"`
}

func (f *LoginForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(
			&f.Username,
			rule.Required,
			rule.Min(3),
			rule.Max(30),
			rule.Regex(`^[a-z0-9_]+$`),
		),
		rule.Field(
			&f.Password,
			rule.Required,
		),
	)
}

func Login(r *web.Request) *web.Response {
	return inertia.Render("Auth/Login", inertia.Props{})
}

func StoreLogin(r *web.Request) *web.Response {
	form, err := r.Validate[LoginForm]()
	if err != nil {
		return web.Fail(err)
	}

	limit := rate.PerMinute(5)
	key := "login:" + strings.ToLower(form.Username) + "|" + r.IP()

	if _, err := rate.Check(r, key, limit); err != nil {
		if tooMany, ok := errors.AsType[*rate.TooManyAttemptsError](err); ok {
			return web.Fail(
				tooMany.On(
					"username",
					"Too many login attempts. Please try again later.",
				),
			)
		}

		return web.Fail(err)
	}

	if err := auth.Attempt(
		r,
		form.Username,
		form.Password,
		form.Remember,
	); err != nil {
		_ = rate.Hit(r, key, limit)

		return web.Fail(err)
	}

	_ = rate.Clear(r, key)

	return auth.RedirectIntendedRoute("dashboard")
}
