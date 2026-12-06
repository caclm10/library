package settings

import (
	"net/http"

	"go.laravel.com/db"
	"go.laravel.com/hash"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/support/flash"
)

type UpdatePasswordForm struct {
	CurrentPassword string `json:"current_password"`
	Password        string `json:"password"`
}

func (f *UpdatePasswordForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.CurrentPassword,
			rule.Required,
			hash.Password,
		),
		rule.Field(&f.Password,
			rule.Required,
			rule.Min(6),
			hash.Password,
		),
	)
}

func UpdatePassword(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	if user == nil {
		return web.Abort(http.StatusUnauthorized)
	}

	form, err := r.Validate[UpdatePasswordForm]()
	if err != nil {
		return web.Fail(err)
	}

	if !hash.Check(form.CurrentPassword, user.Password) {
		return web.Invalid(
			"current_password",
			"The current password is incorrect.",
		)
	}

	hashed, err := hash.Make(r, form.Password)
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Update(r, user, db.Values{
		"password": hashed,
	}); err != nil {
		return web.Fail(err)
	}

	flash.Success(r, "Password updated successfully.")

	return web.RedirectRoute("settings.security")
}
