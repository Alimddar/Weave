# Backend Scaffolding Status

The original scaffolding document has been intentionally retired as the source of truth.

## Why

The repository has moved past the initial empty-file scaffold phase, and the current runtime architecture is now simpler than the original generated blueprint:

- Redis removed
- Celery removed
- Docker Compose reduced to MySQL + Spring Boot
- OAuth + JWT kept as the active authentication flow

## Current Authoritative Docs

Use these files instead:

- `README.md`
- `project-architecture.md`
- `docker_environment.md`
- `ARCHITECTURE_LOG.md`

## Current Reality

The repo already contains:

- a runnable Spring Boot main application
- MySQL-backed JPA entities and repositories
- OAuth2 login success handling with JWT issuance
- a simplified FastAPI service without Redis configuration

If you need to scaffold additional modules in the future, do it against the current architecture docs rather than the original Redis/Celery-oriented bootstrap script.
