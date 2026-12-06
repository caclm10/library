package rules

import (
	"context"
	"strings"
	"unicode"

	"go.laravel.com/validation"
)

type ISBN struct{}

func NormalizeISBN(value string) string {
	return strings.ToUpper(strings.Map(func(r rune) rune {
		if r == '-' || unicode.IsSpace(r) {
			return -1
		}

		return r
	}, value))
}

func (ISBN) Validate(
	ctx context.Context,
	field validation.Field,
) error {
	isbn := NormalizeISBN(field.String())

	if validISBN10(isbn) || validISBN13(isbn) {
		return nil
	}

	return field.Fail(
		"The :attribute must be a valid ISBN-10 or ISBN-13.",
	)
}

func validISBN10(isbn string) bool {
	if len(isbn) != 10 {
		return false
	}

	sum := 0

	for i := 0; i < 10; i++ {
		char := isbn[i]
		digit := 0

		if i == 9 && char == 'X' {
			digit = 10
		} else if char >= '0' && char <= '9' {
			digit = int(char - '0')
		} else {
			return false
		}

		sum += digit * (10 - i)
	}

	return sum%11 == 0
}

func validISBN13(isbn string) bool {
	if len(isbn) != 13 {
		return false
	}

	if !strings.HasPrefix(isbn, "978") &&
		!strings.HasPrefix(isbn, "979") {
		return false
	}

	sum := 0

	for i := 0; i < 13; i++ {
		char := isbn[i]

		if char < '0' || char > '9' {
			return false
		}

		digit := int(char - '0')

		if i%2 == 0 {
			sum += digit
		} else {
			sum += digit * 3
		}
	}

	return sum%10 == 0
}
