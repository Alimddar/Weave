# Server API Layer

The current Spring Boot API layer keeps the original controller and service boundaries, but the active local runtime is simpler than the original blueprint.

## Public Endpoints

- `GET /api/v1/events`
- `GET /api/v1/events/{eventId}`
- `POST /api/v1/events/{eventId}/register`
- `POST /api/v1/events/{eventId}/match`
- `GET /api/v1/events/{eventId}/groups/my-group`
- `GET /api/v1/users/{userId}`
- `PUT /api/v1/users/{userId}`
- `DELETE /api/v1/users/{userId}`

## Internal Endpoint

- `POST /api/v1/internal/groups/assignments`

This endpoint is protected by `X-Service-Token` via `ServiceTokenValidator`.

## Authentication Behavior

- Public OAuth routes are handled by Spring Security under `/oauth2/**`
- Successful Google login redirects back to the configured frontend URL with a JWT
- Application endpoints require a bearer token

## AI Handoff Status

The FastAPI integration points are still placeholders. The current implementation does not use Redis or Celery for background orchestration. If AI work is resumed, the next step should build on the existing FastAPI `BackgroundTasks` path or another simpler queueing model.
