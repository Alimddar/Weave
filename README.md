# Weave Backend

The current local baseline is intentionally simple:

- Spring Boot API with Google OAuth2 and JWT support
- MySQL in Docker for persistence
- FastAPI kept as a separate optional service for future AI work
- No Redis
- No Celery

## Quick Start

1. Update `server/.env` with your real OAuth and JWT values.
2. Start the local stack:

```bash
cd docker
docker compose up --build
```

3. Open the API at `http://localhost:8080`.

## Required `server/.env` Values

These are the values that matter for the current runnable baseline:

- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `JWT_SECRET`

These already have sensible local defaults in the repo and do not usually need changing for basic Docker startup:

- `SPRING_PROFILE`
- `MYSQL_HOST`
- `MYSQL_PORT`
- `MYSQL_DB`
- `MYSQL_USER`
- `MYSQL_PASSWORD`
- `INTERNAL_SERVICE_TOKEN`
- `FRONTEND_BASE_URL`
- `FRONTEND_OAUTH2_REDIRECT_URL`

## Optional FastAPI Run

FastAPI is not part of the default Docker Compose stack anymore. If you want to run it separately:

```bash
cd fastapi
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
# Weave
