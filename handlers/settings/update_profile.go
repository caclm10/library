package settings

import (
	"net/http"

	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
	"app/support/flash"
)

type UpdateProfileForm struct {
	Name     string `json:"name"`
	Username string `json:"username" transform:"lowercase"`
}

func (f *UpdateProfileForm) Rules(r *web.Request) (validation.Rules, error) {
	user := models.CurrentUser(r)

	return validation.For(f,
		rule.Field(&f.Name,
			rule.Required,
			rule.Max(255),
		),
		rule.Field(&f.Username,
			rule.Bail,
			rule.Required,
			rule.Min(3),
			rule.Max(30),
			rule.Regex(`^[a-z0-9_]+$`),
			model.Unique[models.User]().Ignore(user),
		),
	), nil
}

func UpdateProfile(r *web.Request) *web.Response {
	user := models.CurrentUser(r)

	if user == nil {
		return web.Abort(http.StatusUnauthorized)
	}

	form, err := r.Validate[UpdateProfileForm]()
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Update(r, user, db.Values{
		"name":     form.Name,
		"username": form.Username,
	}); err != nil {
		return web.Fail(err)
	}

	flash.Success(r, "Profile updated successfully.")

	return web.RedirectRoute("settings.profile")
}
