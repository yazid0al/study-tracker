# Study Tracker

Study Tracker is a Django web application for planning, recording, and analyzing personal study sessions. It includes account registration and login, categorized study materials, stopwatch and timer modes, and analytics for completed sessions.

## Features

- User registration and authentication
- Stopwatch and timer study modes
- Study session history and total tracked time
- Custom study materials/categories with colors
- Analytics with weekly, monthly, and custom date ranges
- Charts for daily study duration and session type breakdown
- Django administration interface

## Tech Stack

- Python 3.12
- Django 6.0.2
- SQLite for local development
- PostgreSQL support via `DATABASE_URL`
- Gunicorn and Whitenoise for deployment
- HTML, CSS, and JavaScript

## Getting Started

### Prerequisites

- Python 3.12
- `pip`
- A virtual environment tool such as `venv`

### Installation

```bash
git clone https://github.com/yazid0al/study-tracker.git
cd study-tracker
python -m venv .venv
```

Activate the virtual environment:

**macOS/Linux**

```bash
source .venv/bin/bin/activate
```

**Windows**

```bash
.venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### Configuration

The project uses SQLite by default. Set environment variables when deploying or running with a custom database:

```bash
SECRET_KEY=your-secret-key
DEBUG=True
DATABASE_URL=postgresql://user:password@host:5432/database
```

- `SECRET_KEY`: Django secret key. A development fallback is defined in settings, but a strong secret should be provided in production.
- `DEBUG`: Set to `True` only in development.
- `DATABASE_URL`: PostgreSQL or other supported database URL. SQLite is used when this is not set.

### Database Setup

```bash
python manage.py migrate
```

Optionally, create an administrator account:

```bash
python manage.py createsuperuser
```

### Run the Application

```bash
python manage.py runserver
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) in your browser.

## Usage

1. Register for an account or log in.
2. Add study materials such as subjects or courses.
3. Start a stopwatch or timer session.
4. Associate the session with a material if desired.
5. View the dashboard for recent sessions and total tracked time.
6. Open Analytics to review study time for the selected period.

## Project Structure

```text
study-tracker/
├── accounts/          # Registration, login, and logout
├── study_sessions/    # Study session, material, and analytics logic
├── study_tracker/     # Django project settings and URLs
├── templates/         # HTML templates
├── static/            # CSS and JavaScript assets
├── manage.py          # Django management entry point
├── requirements.txt   # Python dependencies
├── Procfile           # Production Gunicorn command
└── runtime.txt        # Python runtime configuration
```

## Main Routes

| Route | Description |
| --- | --- |
| `/accounts/register/` | Create a new account |
| `/accounts/login/` | Sign in |
| `/accounts/logout/` | Sign out |
| `/` | Dashboard and recent study sessions |
| `/session/new/` | Start a stopwatch or timer session |
| `/analytics/` | View study analytics |
| `/materials/` | Manage study materials |
| `/admin/` | Django administration |

## Testing

Run Django's test suite with:

```bash
python manage.py test
```

## Deployment

The repository includes a `Procfile` for platforms that run Gunicorn:

```text
web: gunicorn study_tracker.wsgi --log-file -
```

Before deploying:

- Set a secure `SECRET_KEY`.
- Set `DEBUG=False`.
- Configure `DATABASE_URL` for PostgreSQL or another supported database.
- Configure allowed hosts and HTTPS settings as appropriate.
- Run database migrations:

```bash
python manage.py migrate
```

## License

No license has been specified for this repository. Add one if you want others to know how the project may be used or redistributed.
