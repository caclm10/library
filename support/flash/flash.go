package flash

import "go.laravel.com/web"

type Message struct {
	Type    string `json:"type"`
	Message string `json:"message"`
}

func send(r *web.Request, kind string, message string) {
	r.Session().Flash("toast", Message{
		Type:    kind,
		Message: message,
	})
}

func Success(r *web.Request, message string) {
	send(r, "success", message)
}

func Error(r *web.Request, message string) {
	send(r, "error", message)
}

func Warning(r *web.Request, message string) {
	send(r, "warning", message)
}

func Info(r *web.Request, message string) {
	send(r, "info", message)
}
