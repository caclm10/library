<p align="center">     <img src="public/favicon.svg" width="80" alt="Library Logo"> </p>

<h1 align="center">Library</h1>

<p align="center">     A little space for every story. </p>

<p align="center">     Collect your books, track your reading, and rediscover the stories that stay with you. </p>

Overview

Library is a personal book management and reading tracker application built with Laravel for Go and React.

It provides a simple and comfortable space to organize your book collection, track reading progress, and manage your reading journey through a clean, responsive interface.

Features

Personal Library — Add, edit, delete, and organize your book collection.

Book Covers — Upload, replace, and remove custom book covers.

Reading Tracker — Track reading progress by page count.

Reading Status — Organize books into To Read, Reading, and Completed.

Favorites — Keep your favorite books in a dedicated collection.

Dashboard — View library statistics, reading overview, and recently added books.

Search and Filtering — Find books by title, author, or ISBN.

Authentication — Username-based registration and authentication.

Account Settings — Manage your profile and password.

Appearance — Light, Dark, and System themes with persistent preferences.

Responsive Design — Designed for desktop, tablet, and mobile devices.

Animated Terrain — WebGPU-powered scenery on welcome and authentication pages, with a gradient fallback.

Notifications — Persistent toast notifications across page navigation.

Tech Stack

Technology

Purpose

Go 1.27

Backend language

Laravel for Go 0.2

Backend framework

React 19

Frontend library

TypeScript

Frontend language

Inertia.js 3

Full-stack integration

Tailwind CSS 4

Styling

SQLite

Database

Vite+

Development and build tooling

Motion

UI animations

Lucide

Icons

Sonner

Toast notifications

vgpu

WebGPU rendering

Requirements

Go 1.27 or later

Node.js 22.18+, 24.11+, or 26+ (supported versions as defined in package.json)

npm

Laravel CLI for Go

Git

A WebGPU-compatible browser is recommended for the animated terrain experience.

Getting Started

1. Install dependencies

go mod download
npm ci

2. Configure the environment

cp .env.example .env

Configure the application environment and generate an application key:

laravel key:generate

The application uses SQLite as its default database.

3. Run database migrations

laravel migrate

4. Start the development server

npm run dev

This command starts the application server, queue worker, and frontend development server.

Open the application at:

http://localhost:8000

Development

Available Commands

Command

Description

npm run dev

Start all development services

npm run dev:server

Start the Go development server

npm run dev:queue

Start the queue worker

npm run dev:vite

Start the frontend development server

npm run types:check

Run TypeScript type checking

npm run check

Run frontend code checks

npm run check:fix

Fix supported frontend code issues

go test ./...

Run backend tests

go vet ./...

Run Go static analysis

laravel route:list

List registered application routes

Production Build

Build the frontend assets:

npm ci
npm run build

Compile the Go application:

go build -o app .

Before deploying, configure the production environment, disable debug mode, generate a secure application key, and run the required database migrations.

Data Storage

Library stores its application data and uploaded book covers locally.

Path

Description

storage/database.sqlite

SQLite database

storage/app/public/book-covers/

Uploaded book covers

storage/logs/

Application logs

Database files, uploaded covers, environment files, and compiled assets are excluded from version control.

Back up the database and uploaded book covers regularly. Use a SQLite-compatible backup method to ensure database consistency.

License

This project is licensed under the MIT License.

See LICENSE.md for details.

<p align="center">
    A quiet place for your reading journey.
</p>