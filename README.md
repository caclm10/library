<p align="center">
    <img src="public/favicon.svg" width="80" alt="Library Logo">
</p>

<h1 align="center">Library</h1>

<p align="center">A little space for every story.</p>

<p align="center">Collect your books, track your reading, and rediscover the stories that stay with you.</p>

## Overview

Library is a personal book management and reading tracker application built with Laravel for Go and React.

It provides a simple and comfortable space to organize your book collection, track reading progress, and manage your reading journey through a clean, responsive interface.

## Screenshots

### Welcome

![Welcome Page](docs/screenshots/welcome.png)

### Overview

![Overview Page](docs/screenshots/overview.png)

## Features

- **Personal Library** — Add, edit, delete, and organize your book collection.
- **Book Covers** — Upload, replace, and remove custom book covers.
- **Reading Tracker** — Track reading progress by page count.
- **Reading Status** — Organize books into To Read, Reading, and Completed.
- **Favorites** — Keep your favorite books in a dedicated collection.
- **Dashboard** — View library statistics, reading overview, and recently added books.
- **Search and Filtering** — Find books by title, author, or ISBN.
- **Authentication** — Username-based registration and authentication.
- **Account Settings** — Manage your profile and password.
- **Appearance** — Light, Dark, and System themes with persistent preferences.
- **Responsive Design** — Designed for desktop, tablet, and mobile devices.
- **Animated Terrain** — WebGPU-powered scenery on welcome and authentication pages, with a gradient fallback.
- **Notifications** — Persistent toast notifications across page navigation.

## Tech Stack

| Technology         | Purpose                       |
| ------------------ | ----------------------------- |
| Go 1.27            | Backend language              |
| Laravel for Go 0.2 | Backend framework             |
| React 19           | Frontend library              |
| TypeScript         | Frontend language             |
| Inertia.js 3       | Full-stack integration        |
| Tailwind CSS 4     | Styling                       |
| SQLite             | Database                      |
| Vite+              | Development and build tooling |
| Motion             | UI animations                 |
| Lucide             | Icons                         |
| Sonner             | Toast notifications           |
| vgpu               | WebGPU rendering              |

## Requirements

- Go 1.27 or later
- Node.js matching `^22.18.0 || ^24.11.0 || >=26.0.0`
- npm
- Laravel CLI for Go (for the development commands below)
- Git

A WebGPU-compatible browser is recommended for the animated terrain experience.

## Getting Started

Run the following commands from the project directory.

### 1. Install dependencies

```bash
go mod download
npm ci
```

### 2. Configure the environment

```bash
cp .env.example .env
laravel key:generate
```

The application uses SQLite as its default database.

### 3. Run database migrations

```bash
laravel migrate
```

### 4. Start the development server

```bash
npm run dev
```

This command starts the application server, queue worker, and frontend development server.

Open the application at http://localhost:8000.

## Development

### Available Commands

| Command               | Description                           |
| --------------------- | ------------------------------------- |
| `npm run dev`         | Start all development services        |
| `npm run dev:server`  | Start the Go development server       |
| `npm run dev:queue`   | Start the queue worker                |
| `npm run dev:vite`    | Start the frontend development server |
| `npm run types:check` | Run TypeScript type checking          |
| `npm run check`       | Run frontend code checks              |
| `npm run check:fix`   | Fix supported frontend code issues    |
| `go test ./...`       | Run backend tests                     |
| `go vet ./...`        | Run Go static analysis                |
| `laravel route:list`  | List registered application routes    |

## Production Build

Install dependencies and build the frontend assets:

```bash
go mod download
npm ci
npm run build
```

Compile the Go application:

```bash
go build -trimpath -o app .
```

Build for the operating system and architecture of the target server. The production runtime requires the compiled application, the `public/` directory, an environment configuration, and writable storage directories.

Node.js and npm are not required at runtime when Inertia SSR is disabled.

## Production Deployment

The following instructions describe a recommended Linux deployment. The production-mode configuration has been tested in a development environment; verify it on the target server before exposing the application to users.

### Prepare a deployment directory

For a **new installation**, run these commands from the source directory after building the application:

```bash
umask 077
DEPLOY_DIR="$HOME/apps/library"
mkdir -m 700 "$DEPLOY_DIR"
install -m 700 app "$DEPLOY_DIR/app"
cp -a public "$DEPLOY_DIR/public"
rm -f "$DEPLOY_DIR/public/hot"
install -m 600 .env.example "$DEPLOY_DIR/.env"
cd "$DEPLOY_DIR"
mkdir -p storage/app/public storage/app/private \
    storage/framework/sessions storage/logs
```

Do not overwrite an existing deployment using these new-installation commands.

```text
library/
├── app
├── .env
├── public/
└── storage/
```

### Environment Configuration

Edit `.env` and set the following values for an HTTPS deployment:

```dotenv
APP_ENV=production
APP_DEBUG=false
APP_URL=https://library.example.com

LOG_CHANNEL=stderr
LOG_LEVEL=info

DATABASE_URL=sqlite:storage/database.sqlite

SESSION_DRIVER=database
SESSION_ENCRYPT=true
SESSION_HTTP_ONLY=true
SESSION_SECURE_COOKIE=true
SESSION_SAME_SITE=lax

CACHE_STORE=database
QUEUE_CONNECTION=database

INERTIA_SSR=false
FILESYSTEM_DISK=local
```

Replace `APP_URL` with the actual application URL. For local HTTP testing only, use `APP_URL=http://localhost:8000` and `SESSION_SECURE_COOKIE=false`.

### Initialize the Application

Generate an application key for a new installation only:

```bash
umask 077
./app key:generate
./app migrate --force
chmod 600 .env storage/database.sqlite
```

Do not regenerate the application key when upgrading or restoring an existing installation. Back up existing data before applying migrations.

### Run the Application

```bash
umask 077
./app serve --host=127.0.0.1 --port=8000
```

For local HTTP testing, verify application availability:

```bash
curl --fail http://localhost:8000/up
```

If `APP_URL` uses a different hostname, send the configured hostname in the health check. For example:

```bash
curl --fail -H 'Host: library.example.com' http://127.0.0.1:8000/up
```

For production, run the application as an unprivileged user under a service manager such as systemd, and place it behind an HTTPS reverse proxy. Configure trusted proxy settings as required and verify HTTPS, authentication, secure cookies, and application availability on the target server.

Run a separate queue worker if background jobs are introduced.

## Data Storage

Library stores its application data and uploaded files locally.

| Path                              | Description                                   |
| --------------------------------- | --------------------------------------------- |
| `.env`                            | Environment configuration and application key |
| `storage/database.sqlite`         | SQLite database                               |
| `storage/app/public/`             | Publicly accessible uploaded files            |
| `storage/app/public/book-covers/` | Uploaded book covers                          |
| `storage/app/private/`            | Private application files                     |
| `storage/framework/`              | Runtime files                                 |
| `storage/logs/`                   | Application log directory                     |
| `public/build/`                   | Compiled frontend assets                      |

Database files, uploaded files, environment files, and compiled assets are excluded from version control.

The application uses SQLite with write-ahead logging (WAL). Avoid copying only the database file while the application is running.

Uploaded book covers are stored on the public filesystem and can be accessed without authentication if their URLs are known. Do not upload confidential images as book covers.

## Backup and Recovery

Regular backups should include:

- The SQLite database.
- Public and private application storage.
- The environment configuration, including the application key.

An offline backup is recommended for a simple deployment. Stop the application and any other database or storage writers before creating the backup.

Use a SQLite-compatible backup method and verify the resulting database and archive integrity. Keep backups in a restricted location, protect sensitive configuration data, and maintain a separate copy outside the application server. Retain compatible application binaries and frontend assets separately if they are not included in the backup.

When restoring an installation:

1. Verify the backup archive and its checksums.
2. Restore the database, uploaded files, and environment configuration to an isolated directory.
3. Use compatible application binaries and frontend assets.
4. Preserve the original application key.
5. Verify database integrity and application functionality before making the application available.

Configure backup retention and scheduling according to the deployment environment, and test recovery regularly.

## License

This project is licensed under the MIT License.

See [LICENSE.md](LICENSE.md) for details.

<p align="center">A quiet place for your reading journey.</p>
