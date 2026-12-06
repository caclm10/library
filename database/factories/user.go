package factories

import (
	"strings"

	"go.laravel.com/factory"

	"app/models"
)

var User = factory.New(func(fake *factory.Faker) models.User {
	return models.User{
		Name:     fake.Name(),
		Username: "user_" + strings.ToLower(fake.Alphanumeric(16)),
		Password: fake.Password(),
	}
})
