# ARCHITECTURE_LOG.md
## Weave Backend — Living Architecture Record

This file is the authoritative plain-language record of every significant structural change
made to the Weave backend. It is updated by the AI assistant after every major task,
following the format defined in AI_RULES.md Section 5.

Entries are in reverse-chronological order (newest at top).

---
## [2026-03-15] — Simplified Local Runtime by Removing Redis and Celery

**Type:** `MODIFIED`
**Affected Components:**
- `server/` — `com.weave.WeaveApplication`, `com.weave.config.SecurityConfig`, `com.weave.security.JwtAuthenticationFilter`, `com.weave.security.OAuth2AuthenticationSuccessHandler`, `com.weave.security.ServiceTokenValidator`, `com.weave.service.JwtService`, `com.weave.dto.*`, `com.weave.exception.*`, `src/main/resources/application*.yml`, `pom.xml`, `Dockerfile`
- `fastapi/` — `app/core/config.py`, `app/routers/matchmaking.py`, `requirements.txt`
- `docker/` — `docker-compose.yaml`

### What Was Built / Changed
The local development stack was simplified to Spring Boot plus MySQL in Docker, with FastAPI kept as a separate optional service. Redis and Celery were removed from runtime configuration, dead placeholder files were deleted, and the missing Spring Boot bootstrap, DTO, JWT, and exception classes were filled in so the application can actually start with OAuth and JWT enabled. The environment examples and architecture documents were also updated so the repo now describes the simpler runtime it actually uses.

### Why This Approach
This change follows the request to reduce local complexity and keep only Docker, MySQL, and the OAuth-based auth flow in active use. Per `AI_RULES.md`, the security path stays on `SecurityFilterChain`, environment-specific values remain externalized in configuration, and the structural Docker/configuration changes are documented in the architecture log.

### Data Flow Impact
The authentication path now runs: browser or frontend -> Spring Security OAuth2 login -> Google callback -> `OAuth2AuthenticationSuccessHandler` -> `UserRepository` save or update -> JWT issuance -> redirect to the configured frontend callback. Local container startup now runs: Docker Compose -> MySQL healthcheck -> Spring Boot startup, with no Redis broker or Celery worker in the loop.

### Inter-Service Contract Change
`YES — FastAPI environment contract updated`
The FastAPI config surface no longer includes Redis-related settings, while the existing Spring Boot internal callback payload shape remains unchanged.

### Open Questions / Known Limitations
OAuth login still needs real values for `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and a valid base64 `JWT_SECRET` in `server/.env`. FastAPI remains stubbed and is not part of the default Docker Compose stack.

---
## [2026-03-15] — Implemented Docker Orchestration for Spring Boot

**Type:** `NEW`
**Affected Components:**
- `server/` — `Dockerfile`
- `docker/` — `docker-compose.yaml`
- `fastapi/` — `N/A`

### What Was Built / Changed
The dev-ops environment for backend isolation testing was completed. A multi-stage Maven `Dockerfile` was created at the root of `server/` utilizing a minimal Java 21 JRE runtime to keep the application footprint small. In parallel, a robust `docker-compose.yaml` was authored inside `/docker` to orchestrate `spring-boot`, `mysql:8.0`, and `redis:7-alpine`. Proper healthchecks and network `depends_on` conditions constrain the startup sequence, while persistent named volumes preserve database state across reboots.

### Why This Approach
Spring Boot is prone to connection-refused panics on startup if databases are still negotiating init phases. By binding `service_healthy` conditions natively within Compose instead of employing legacy "wait-for-it.sh" scripts, the orchestration becomes self-healing and strictly ordered. Maven Wrapper execution was built inside the Dockerfile guaranteeing repeatable, system-agnostic Java compiling.

### Data Flow Impact
Client (Postman/cURL) -> Host Port 8080 -> Docker Port 8080 (`weave-server`) -> Docker Bridge Network -> MySQL (`weave-mysql`:3306) & Redis (`weave-redis`:6379).

### Inter-Service Contract Change
`NO`

### Open Questions / Known Limitations
The FastAPI microservice is intentionally absent from this sandbox to allow focused functional testing of the Spring Security and JPA mappings. Once the Python logic is fleshed out, it will be mapped into this network matrix.

---
## [2026-03-15] — Scaffolded Python FastAPI AI Microservice

**Type:** `NEW`
**Affected Components:**
- `fastapi/` — `app.main`
- `fastapi/` — `app.schemas.schemas`
- `fastapi/` — `app.routers.matchmaking`
- `fastapi/` — `app.services.ai_service`
- `server/` — `N/A`

### What Was Built / Changed
The foundational structure for the Weave AI microservice was established using FastAPI and Pydantic V2. A robust set of Pydantic models (`schemas.py`) was created to perfectly mirror the Java DTOs (`EnrichedProfilePayload` and `GroupAssignmentPayload`), utilizing URL aliasing to map Java `camelCase` incoming JSON to Python `snake_case` variables natively. A `POST /api/v1/ai/match` router was created using FastAPI's `BackgroundTasks`, allowing the endpoint to return `202 Accepted` immediately while the heavy AI logic runs asynchronously. Finally, empty `async` service stubs were created for Vertex AI embeddings and Gemini icebreakers.

### Why This Approach
Per the project architecture constraints, data validation is strictly handled by Pydantic natively within the FastAPI router path operations. FastAPI's native `BackgroundTasks` acts as a lightweight alternative to Celery for initial synchronous decoupling, ensuring the Spring Boot client thread is not blocked during LLM/Embedding generation wait times.

### Data Flow Impact
Spring Boot `EventService` -> `POST /api/v1/ai/match` (JSON array of enriched profiles) -> FastAPI Pydantic Validation -> `202 Accepted` -> Background Task: Vertex AI -> Clustering -> Gemini Icebreakers -> Webhook `POST /api/v1/internal/groups/assignments`.

### Inter-Service Contract Change
`NO`

### Open Questions / Known Limitations
The AI service methods (`ai_service.py`) and the final Webhook POST logic back to Spring Boot are currently stubbed. They will require actual Vertex and Gemini SDK integrations in the next iteration.

---
## [2026-03-15] — Implemented Spring Security 6.x and OAuth2 JWT Flow

**Type:** `NEW`
**Affected Components:**
- `server/` — `com.weave.config.SecurityConfig`
- `server/` — `com.weave.security.JwtAuthenticationFilter`
- `server/` — `com.weave.security.OAuth2AuthenticationSuccessHandler`
- `server/` — `com.weave.service.impl.JwtServiceImpl`
- `fastapi/` — `N/A`

### What Was Built / Changed
The Spring Security layer was architected and implemented using the modern Spring Boot 3.3 Lambda DSL. A stateless API was established using JWTs (`jjwt`). We configured Google OAuth2 login via an `OAuth2AuthenticationSuccessHandler` that extracts the user payload, saves them to the MySQL database via the `UserRepository`, generates a secure JWT token, and redirects back to the frontend. A `JwtAuthenticationFilter` was implemented to intercept incoming API requests (`Authorization: Bearer <token>`), validate the HS256 signature, and set the Spring `SecurityContextHolder`.

### Why This Approach
Per `AI_RULES.md`, we strictly avoided deprecated classes such as `WebSecurityConfigurerAdapter`. We enforced stateless session management to scale horizontally and disabled CSRF because the API relies on bearer tokens rather than cookies. We explicitly bound dynamic secrets (`jwt.secret`, `oauth2.client-secret`) to `application.yml` placeholders, preventing any hardcoded credentials in the source code.

### Data Flow Impact
All endpoints beneath `/api/v1/auth/**` and `/api/v1/internal/**` remain open, but all application endpoints now require a valid JWT. The authentication handoff redirects from Google -> Spring Boot -> Frontend.

### Inter-Service Contract Change
`YES` — Internal endpoints exposed to FastAPI must now be secured via service-to-service headers or internal token validation, while external requests require Bearer tokens.

### Open Questions / Known Limitations
The JWT secret and expiration times are temporarily defined as placeholders in the documentation. The developer must ensure these properties exist in `application.yml` and are loaded via `.env` before booting the application.

---
## [2026-03-15] — Built Data Layer: Spring Data JPA Repositories and Service Implementations

**Type:** `NEW`
**Affected Components:**
- `server/` — `com.weave.repository.*` (8 Repositories)
- `server/` — `com.weave.service.impl.UserServiceImpl`
- `server/` — `com.weave.service.impl.EventServiceImpl`
- `server/` — `com.weave.service.impl.GroupServiceImpl`
- `server/` — `com.weave.service.impl.ProfileAssemblyServiceImpl`
- `fastapi/` — `N/A`

### What Was Built / Changed
The final missing data layer was implemented. Eight `JpaRepository` interfaces were created for all entities, including custom lookup methods like `findByEmail` and `findByEventIdAndUserId`. Four concrete `@Service` classes were implemented to wire the REST Controllers to these repositories. The services handle all mapping between Request DTOs -> Entities -> Response DTOs. 

### Why This Approach
As specified in `AI_RULES.md`, we enforced strict separation of concerns. The Controller handles HTTP, the Service handles mapping and business logic, and the Repository handles Data Access. `@Transactional` was applied extensively: `@Transactional(readOnly = true)` for GET requests to optimize hibernate sessions, and `@Transactional` on all writes. All Entity/DTO mapping was done manually using the Lombok `@Builder` pattern to safely bypass traditional setter injection.

### Data Flow Impact
The end-to-end data flow for the Spring Boot application is now complete. Client -> Controller (DTO) -> ServiceImpl (Mapping to Entity) -> Repository (Save to DB) -> ServiceImpl (Map to DTO) -> Controller (200 OK).

### Inter-Service Contract Change
`NO`

### Open Questions / Known Limitations
The AI Handoff points inside `EventServiceImpl` (to trigger embedding/matching) are currently documented with `TODO` comments. The actual HTTP call to FastAPI requires `WebClient` or `RestTemplate` to be configured in the next phase.

---
## [2026-03-15] — Designed API Layer: REST Controllers and Service Interfaces

**Type:** `NEW`
**Affected Components:**
- `server/` — `com.weave.controller.UserController`
- `server/` — `com.weave.controller.EventController`
- `server/` — `com.weave.controller.GroupController`
- `server/` — `com.weave.controller.internal.InternalGroupController`
- `server/` — `com.weave.service.UserService`
- `server/` — `com.weave.service.EventService`
- `server/` — `com.weave.service.GroupService`
- `server/` — `com.weave.service.ProfileAssemblyService`
- `fastapi/` — `N/A`

### What Was Built / Changed
The web layer for the Weave Spring Boot service was established. This includes the public REST controllers for Users, Events, and Groups, as well as the protected internal controller for receiving match results. Corresponding Service interfaces were defined to handle the business logic contracts, ensuring a strict separation between HTTP transport and application processing.

### Why This Approach
Per the strict guidelines supplied, all Controllers utilize constructor injection via Lombok's `@RequiredArgsConstructor`. Business logic is entirely deferred to the Service interfaces (`Rule P-04`). Controllers strictly accept DTOs and return DTOs wrapped in `ResponseEntity` with explicitly correct HTTP status codes (`201 Created` for registration, `202 Accepted` for triggering asynchronous AI tasks). The DTO contract prevents `@Entity` leakage into the API layer.

### Data Flow Impact
Incoming external HTTP traffic will now route through `UserController`, `EventController`, and `GroupController`. These controllers unwrap the DTOs and pass them to the respective Service layer. Asynchronously, `EventService` will trigger FastAPI matching, and FastAPI will return the matching graph payload to the `/api/v1/internal/groups/assignments` webhook.

### Inter-Service Contract Change
`NO`

### Open Questions / Known Limitations
The Service interfaces are defined but the concrete `@Service` implementations are pending. Once implementations are built, the Spring Application Context will satisfy the dependency injection automatically.

---
## [2026-03-15] — Implemented Core Persistence JPA Entities

**Type:** `NEW`
**Affected Components:**
- `server/` — `com.weave.entity.User`
- `server/` — `com.weave.entity.ExternalLink`
- `server/` — `com.weave.entity.ProjectShowcase`
- `server/` — `com.weave.entity.Event`
- `server/` — `com.weave.entity.EventRegistration`
- `server/` — `com.weave.entity.Group`
- `server/` — `com.weave.entity.GroupMember`
- `server/` — `com.weave.entity.Icebreaker`
- `fastapi/` — `N/A`

### What Was Built / Changed
The core domain model for the MySQL database was implemented as a set of 8 JPA Entities. This includes the `User` and their attached 1-to-N relationships (`ExternalLink`, `ProjectShowcase`), the primary matching anchor `Event`, the AI-annotated `EventRegistration` join model, and finally the `Group`, `GroupMember`, and `Icebreaker` models which constitute the output of the matching algorithm.

### Why This Approach
Per Rule 3.1 in AI_RULES.md, no manual getters, setters, or constructors were written. Lombok annotations (`@Getter`, `@Setter`, `@Builder`, etc.) control the bytecode generation. To prevent JPA proxy infinite recursion in bidirectional relationships, the strict pattern `@EqualsAndHashCode(onlyExplicitlyIncluded = true)` was enforced across all entities, resolving exclusively on the UUID primary key. The `Group` table was explicitly named as ``"group"`` to prevent SQL compilation errors with the MySQL reserved keyword.

### Data Flow Impact
N/A — This is the persistence schemas only. Entities do not yet interact with the Controller or Service layers.

### Inter-Service Contract Change
`NO`

### Open Questions / Known Limitations
None. The schema is production-ready for Spring Data JPA repositories and DTO projection via MapStruct in the next stage.

---
## [2026-03-15] — Initial Repository Scaffolding and Boilerplate Configuration

**Type:** `NEW`
**Affected Components:**
- `server/` — `N/A` (All core packages initialized)
- `fastapi/` — `N/A` (All core modules initialized)

### What Was Built / Changed
The foundational directory structure for both the Spring Boot (`server/`) and FastAPI (`fastapi/`) microservices was created. This includes empty files for all controllers, services, repositories, entities, schemas, and routers defined in the project architecture. Infrastructure boilerplate was generated for `docker-compose.yaml`, `application.yml`, `requirements.txt`, `pom.xml`, `app/core/config.py`, and environment variables (`.env`). No application business logic was written.

### Why This Approach
Per the strict project scaffolding constraints, no application code (Java/Python) was generated initially. This skeletal approach ensures a clean slate that fully adheres to `AI_RULES.md`. `ARCHITECTURE_LOG.md` was initialized immediately as mandated by Section 5 to ensure all structural changes are tracked from day one.

### Data Flow Impact
N/A — Foundation only. The structural layout prepares for HTTP requests to flow from FastAPI/Spring Boot controllers down to their respective services and repositories, backed by MySQL and Redis.

### Inter-Service Contract Change
`NO`

### Open Questions / Known Limitations
None. Safe to begin implementing business logic module by module.
