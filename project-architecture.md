## Weave Backend Architecture

This document reflects the current runnable baseline in this repository.

- Spring Boot is the main backend application.
- MySQL is the only infrastructure dependency in Docker Compose.
- Google OAuth2 and JWT are the active authentication path.
- FastAPI remains available as a separate service for AI work, but it is not part of the default Docker stack.
- Redis and Celery have been removed.

## 1. Runtime Overview

### Local Docker Flow

```text
Browser / frontend
  -> Spring Boot (`http://localhost:8080`)
  -> Google OAuth2 callback
  -> JWT redirect back to frontend

Docker Compose
  -> MySQL
  -> Spring Boot
```

### Optional AI Flow

FastAPI can still run independently for future AI endpoints, but it no longer depends on Redis or Celery. The current router uses FastAPI `BackgroundTasks` for lightweight asynchronous work.

## 2. Directory Layout

```text
Weave/
├── server/
│   ├── src/main/java/com/weave/
│   │   ├── WeaveApplication.java
│   │   ├── config/
│   │   │   └── SecurityConfig.java
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── entity/
│   │   ├── exception/
│   │   ├── repository/
│   │   ├── security/
│   │   └── service/
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   ├── application-dev.yml
│   │   └── application-prod.yml
│   ├── Dockerfile
│   ├── pom.xml
│   ├── mvnw
│   ├── .env
│   └── .env.example
├── fastapi/
│   ├── app/
│   │   ├── main.py
│   │   ├── routers/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── core/
│   ├── Dockerfile
│   ├── requirements.txt
│   ├── .env
│   └── .env.example
├── docker/
│   └── docker-compose.yaml
└── README.md
```

## 3. Spring Boot Architecture

### Build and Boot

- `server/pom.xml` is the active build descriptor.
- `server/Dockerfile` builds with a Maven builder image and runs the packaged Spring Boot jar on Java 21.
- `server/mvnw` now delegates to a locally installed `mvn` if one exists, but Docker is the supported no-install path.

### Security and OAuth

- `com.weave.config.SecurityConfig` defines the `SecurityFilterChain`.
- `com.weave.security.OAuth2AuthenticationSuccessHandler` handles the Google login success path, upserts the user, creates a JWT, and redirects to the configured frontend callback URL.
- `com.weave.security.JwtAuthenticationFilter` validates bearer tokens and exposes the `userId` claim to controllers through `@RequestAttribute`.
- `com.weave.security.ServiceTokenValidator` protects `/api/v1/internal/**` with `X-Service-Token`.

### Data Layer

- JPA entities live under `server/src/main/java/com/weave/entity/`.
- Spring Data repositories live under `server/src/main/java/com/weave/repository/`.
- MySQL is the persistence store for users, events, registrations, groups, and icebreakers.

### Configuration

`server/src/main/resources/application.yml` contains:

- datasource configuration for MySQL
- OAuth2 client registration for Google
- JWT settings
- frontend redirect settings
- internal service token configuration

`application-dev.yml` enables `ddl-auto: update` and SQL logging for local development. `application-prod.yml` keeps stricter defaults.

## 4. FastAPI Architecture

### Current Role

FastAPI is still present as an optional AI service, but the current repository does not run it by default in Docker Compose.

### Important Files

- `fastapi/app/main.py` creates the FastAPI app and mounts the matchmaking router.
- `fastapi/app/routers/matchmaking.py` accepts profile payloads and dispatches lightweight background work with `BackgroundTasks`.
- `fastapi/app/schemas/schemas.py` holds the shared Pydantic models used by the current router.
- `fastapi/app/services/ai_service.py` contains async stub functions for embeddings, clustering, and icebreaker generation.
- `fastapi/app/core/config.py` holds all environment-backed settings and no longer includes Redis.

## 5. Docker Compose

`docker/docker-compose.yaml` now defines only two services:

- `mysql`
- `spring-boot`

Important behavior:

- MySQL has a healthcheck and a persistent named volume.
- Spring Boot waits for MySQL to become healthy before starting.
- Spring Boot reads its runtime configuration from `../server/.env`.

## 6. Environment Strategy

### `server/.env`

The current local Docker path expects:

- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `JWT_SECRET`

The following have safe local defaults committed in the example file:

- `SPRING_PROFILE`
- `MYSQL_HOST`
- `MYSQL_PORT`
- `MYSQL_DB`
- `MYSQL_USER`
- `MYSQL_PASSWORD`
- `INTERNAL_SERVICE_TOKEN`
- `FRONTEND_BASE_URL`
- `FRONTEND_OAUTH2_REDIRECT_URL`

### `fastapi/.env`

FastAPI still uses:

- `GEMINI_API_KEY`
- `VERTEX_PROJECT_ID`
- `VERTEX_LOCATION`
- `PINECONE_API_KEY`
- `PINECONE_INDEX_NAME`
- `SPRING_CALLBACK_URL`
- `INTERNAL_SERVICE_TOKEN`
- `GCS_BUCKET_NAME`

There is no Redis-related configuration left in the FastAPI env contract.
