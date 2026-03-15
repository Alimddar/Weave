# FastAPI AI Microservice Scaffolding

Below is the structured output containing the step-by-step reasoning and raw Python code for the foundational FastAPI microservice. This fulfills the `prompt-for-gemini.txt` constraints.

## 1. <thinking> Block

### FastAPI Pydantic & Routing Architecture Reasoning

1. **Application Setup (`main.py`):**
   - The application requires a clean entry point. I instantiated `FastAPI(title="Weave AI Microservice")`.
   - `CORSMiddleware` was added explicitly because this microservice will be called by the Spring Boot backend (`http://server:8080`) and potentially directly from local dev environments.
   - The router from `app.routers.matchmaking` is included immediately to register the `/api/v1/ai` namespace.

2. **Pydantic Schemas (`schemas.py`):**
   - We need exact JSON parity with the Spring Boot DTOs (`EnrichedProfilePayload` and `GroupAssignmentPayload`).
   - I utilized **Pydantic V2** (`ConfigDict`, `Field`) for robust validation.
   - Because Python prefers `snake_case` but Java sends `camelCase`, I used `alias="camelCaseName"` alongside `model_config = ConfigDict(populate_by_name=True)`. This allows FastAPI to seamlessly accept the Java JSON while letting us write clean Python internally (e.g., `payload.event_id` instead of `payload.eventId`).
   - I nested `ExternalLink` and `ProjectShowcase` as their own `BaseModel`s for strict array validation.

3. **Routing (`matchmaking.py`):**
   - The endpoint `POST /api/v1/ai/match` was created. It strictly enforces that the incoming request body must be a list of `EnrichedProfilePayload`s.
   - Because calling Vertex AI and Gemini for 50 profiles could take >30 seconds (triggering HTTP timeouts on the Spring Boot side), I implemented a **FastAPI `BackgroundTasks` pattern**. 
   - The router immediately returns `HTTP 202 Accepted` (`{"status": "processing"}`), allowing Spring Boot to release its thread. The actual AI logic runs asynchronously in `process_matching_pipeline`.

4. **Service Stubs (`ai_service.py`):**
   - Clean `async def` stubs were written for `generate_vector_embeddings`, `run_clustering_algorithm`, and `generate_group_icebreakers`.
   - These are imported into the routing pipeline, defining the exact data flow for the next implementation phase. No actual API requests are made yet.

## 2. Pydantic Schemas (`schemas.py`)
File: `fastapi/app/schemas/schemas.py` defines `EnrichedProfilePayload` and `GroupAssignmentPayload` with strict V2 configurations.

## 3. FastAPI Setup
Files: `fastapi/app/main.py` (CORS and Uvicorn entry point) and `fastapi/app/routers/matchmaking.py` (Background Task router).

## 4. Service Stub
File: `fastapi/app/services/ai_service.py` housing the Vertex AI and Gemini operational skeletons.

## 5. ARCHITECTURE_LOG.md Update Prepared
The architectural changes have been safely prepended to the `ARCHITECTURE_LOG.md` native file in the project directory.
