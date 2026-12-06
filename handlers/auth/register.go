package auth

import (
	"app/models"

	"go.laravel.com/auth"
	"go.laravel.com/hash"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"
)

type RegisterForm struct {
	Name     string `json:"name"`
	Username string `json:"username" transform:"lowercase"`
	Password string `json:"password"`
}

func (f *RegisterForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(
			&f.Name,
			rule.Required,
			rule.Max(255),
		),
		rule.Field(
			&f.Username,
			rule.Required,
			rule.Min(3),
			rule.Max(30),
			rule.Regex(`^[a-z0-9_]+$`),
			model.Unique[models.User](),
		),
		rule.Field(
			&f.Password,
			rule.Required,
			rule.Min(6),
			hash.Password,
		),
	)
}

func Register(r *web.Request) *web.Response {
	return inertia.Render("Auth/Register", inertia.Props{})
}

func StoreRegister(r *web.Request) *web.Response {
	form, err := r.Validate[RegisterForm]()
	if err != nil {
		return web.Fail(err)
	}

	hashed, err := hash.Make(r, form.Password)
	if err != nil {
		return web.Fail(err)
	}

	user := models.User{
		Name:     form.Name,
		Username: form.Username,
		Password: hashed,
	}

	if err := model.Create(r, &user); err != nil {
		return web.Fail(err)
	}

	if err := auth.Login(r, &user, false); err != nil {
		return web.Fail(err)
	}

	return web.RedirectRoute("dashboard")
}
