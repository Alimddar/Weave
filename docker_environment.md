# Docker Environment

The current local Docker environment is intentionally minimal.

## Services

`docker/docker-compose.yaml` starts:

- `mysql`
- `spring-boot`

There is no Redis service anymore.

## Build Strategy

`server/Dockerfile` now uses a Maven builder image directly instead of depending on the old scaffolded wrapper files. The container build flow is:

1. copy `pom.xml`
2. download Maven dependencies
3. copy `src/`
4. package the application jar
5. run it on a slim Java 21 runtime image

## Startup Behavior

- MySQL exposes port `3306`
- Spring Boot exposes port `8080`
- MySQL has a healthcheck
- Spring Boot waits for MySQL before starting
- Spring Boot loads its runtime environment from `server/.env`

## Run

```bash
cd docker
docker compose up --build
```

## Notes

- The default local database values are already aligned between `docker-compose.yaml`, `application.yml`, and `server/.env.example`.
- For OAuth to work end-to-end, `server/.env` still needs real values for `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `JWT_SECRET`.
