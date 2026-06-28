# Algoverse Project Context

## Overview

Algoverse is a full-stack learning platform built with a Django backend and a React/Vite frontend. The backend provides authentication, notes tracking, progress tracking, topic metadata, and an LLM integration endpoint. The frontend is a React SPA with routing for home, notes, algorithms, data structures, and authentication screens.

## Repository Structure

- `backend/`
  - `backend/` - Django project settings and URL configuration
  - `notes/`, `progress/`, `users/`, `topics/`, `LLMText/` - Django apps
  - `.env` - environment variables for API key and PostgreSQL credentials
  - `db.sqlite3` - local SQLite database file present in repo root
  - `manage.py` - Django management entrypoint
- `frontEnd/`
  - `package.json` / `vite.config.js` - frontend build configuration
  - `src/` - React application source
  - `Pages/` - route page components
  - `components/` - reusable UI components

## Backend Stack and Configuration

- Framework: Django 6.0.x
- API framework: Django REST Framework
- CORS: `django-cors-headers`
- Database: configured for PostgreSQL via environment variables
- Authentication: custom user model defined in `users.User`
- LLM integration: NVIDIA/Gemini-style request in `LLMText.views.LLMText`

### Key backend files

- `backend/backend/settings.py`
  - Loads environment variables with `python-dotenv`
  - `DEBUG = True`
  - `SECRET_KEY` is currently hard-coded in settings (not production-safe)
  - `ALLOWED_HOSTS = []`
  - `AUTH_USER_MODEL = 'users.User'`
  - Database config uses `DB_NAME`, `DB_USERNAME`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`
  - `CORS_ALLOW_ALL_ORIGINS = True`

- `backend/backend/urls.py`
  - `path('user/', include('users.urls'))`
  - `path('api/gentext/', LLMText, name='LLMText')`
  - `path('admin/', admin.site.urls)`

- `backend/LLMText/views.py`
  - Sends a `POST` request to `https://integrate.api.nvidia.com/v1/chat/completions`
  - Uses `GEMINI_API_KEY` from env
  - Builds a prompt asking for a unique 30-word DSA thought
  - Returns the generated `content` in JSON

### Backend models

- `backend/users/models.py`
  - `User` extends `AbstractUser`
  - Adds `google_id` and `profileAvatar`
  - `profileAvatar` choices map to avatar file names like `avatar1.webp`..`avatar8.webp`

- `backend/notes/models.py`
  - `Notes` model with `title`, `content`, `user`, `created_at`, `updated_at`

- `backend/progress/models.py`
  - `Progress` model with `user`, `topic`, `isCompleted`
  - `topic` links to `TopicsList`
  - `unique_together` concept intended for `(user, topic)`

- `backend/topics/models.py`
  - `TopicsList` model with `category`, `difficulty`, `sub_category`, `title`

### Backend views and routes

- `backend/users/views.py`
  - `register(request)` renders `reg.html`
  - No POST handling implemented yet

- `backend/notes/views.py`
  - No implementation yet

## Frontend Stack and Configuration

- Framework: React 19
- Build tool: Vite
- Styling: Tailwind CSS
- Routing: React Router DOM v7.18
- Extra UI libraries: FontAwesome, Rough.js

### Frontend package metadata

- `frontEnd/package.json`
  - scripts: `dev`, `build`, `lint`, `preview`
  - dependencies: `react`, `react-dom`, `react-router-dom`, `tailwindcss`, `roughjs`, FontAwesome packages
  - devDependencies: Vite, Babel, ESLint, types for React, plugin-react

### Frontend entrypoints

- `frontEnd/src/main.jsx`
  - Bootstraps `App` into `#root`

- `frontEnd/src/App.jsx`
  - Defines browser routes using `createBrowserRouter`
  - Routes:
    - `/` -> `Home`
    - `/notes` -> `Notes`
    - `/algorithms` -> `Algorithms`
    - `/datastructures` -> `DataStructures`
    - `/auth/register` -> `RegisterorSignin`
    - `/auth/signin` -> `Login`

- `frontEnd/src/Layouts.jsx`
  - Uses `Navbar` and renders an `Outlet`

### Frontend pages and components

- `frontEnd/Pages/RegisterorSignin.jsx`
  - Registration form UI with username, email, password inputs
  - `sign in with Google` button is UI only
  - includes a `Link` to `/auth/signin`

- `frontEnd/Pages/Login.jsx`
  - Placeholder page showing `Login page`

- `frontEnd/Pages/Home.jsx` / `Notes.jsx` / `Algorithms.jsx` / `DataStructures.jsx`
  - Most of these pages are empty or minimal placeholders

- `frontEnd/components/Navbar.jsx`
  - Navigation links for Home, Notes, Algorithms, Data Structures
  - Sign-in button links to `/auth/register`

## Environment and Deployment Notes

- `.env` variables are loaded in backend settings
- `.env` keys present in backend environment include:
  - `GEMINI_API_KEY`
  - `DB_NAME`
  - `DB_USERNAME`
  - `DB_PASSWORD`
  - `DB_HOST`
  - `DB_PORT`
- The backend is configured for PostgreSQL, but the repo also contains `db.sqlite3` at the project root
- Debug mode is enabled; the code is not production-ready
- Secrets should be kept out of uploaded context when sharing externally

## Current gaps and TODOs

- `backend/users/views.py` register route has no form submission logic
- `backend/notes/views.py` is empty
- `backend/progress/views.py` is empty
- `backend/topics/views.py` is empty
- Frontend pages for notes, algorithms, and data structures are placeholders
- Authentication and API integration logic is not implemented on the frontend
- `APP_DIRS` templates and `users/templates` views are not fully wired

## File Tree Summary

- `backend/`
  - `backend/` - Django settings, URLs, WSGI/ASGI
  - `LLMText/` - LLM endpoint app
  - `notes/` - note model and migrations
  - `progress/` - progress model and migrations
  - `topics/` - topic list model
  - `users/` - custom user model and registration view
- `frontEnd/`
  - `src/` - main React app and routes
  - `Pages/` - page components
  - `components/` - reusable UI widgets

## Usage Summary

- Run the backend from `d:\code\Algoverse\backend` using Django management commands
- Run the frontend from `d:\code\Algoverse\frontEnd` using `npm run dev`
- The backend exposes a REST endpoint at `/api/gentext/`
- The frontend routes are client-side and do not currently submit data to the backend

## Important Notes for LLM Context Upload

This summary is intended to provide a compact description of the codebase, architecture, routes, and integration points. It does not include actual secret values from `.env`. If a full LLM ingest requires environment details, supply them via secure variables rather than embedding secrets directly.