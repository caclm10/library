package books

import (
    "go.laravel.com/inertia"
    "go.laravel.com/model"
    "go.laravel.com/web"

    "app/models"
)

func Edit(r *web.Request) *web.Response {
    user := models.CurrentUser(r)

    book, err := model.Query[models.Book]().
        WhereEq("user_id", user.ID).
        FromRoute(r, "book")

    if err != nil {
        return web.Fail(err)
    }

    return inertia.Render("Books/Edit", inertia.Props{
        "book": book,
    })
}