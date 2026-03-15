from fastapi import APIRouter, HTTPException, BackgroundTasks
from app.schemas.schemas import EnrichedProfilePayload, GroupAssignmentPayload
from app.services import ai_service
import logging

logger = logging.getLogger(__name__)

router = APIRouter(
    prefix="/api/v1/ai",
    tags=["Matchmaking"]
)

@router.post("/match", response_model=dict, status_code=202)
async def trigger_matchmaking(payload: list[EnrichedProfilePayload], background_tasks: BackgroundTasks):
    """
    Endpoint called by Spring Boot to trigger matching for an event.
    Since AI operations take time, we immediately return 202 Accepted
    and process the heavy Vertex/Gemini logic in a background task.
    """
    if not payload:
        raise HTTPException(status_code=400, detail="Payload list cannot be empty")

    event_id = payload[0].event_id
    logger.info(f"Received matchmaking request for event: {event_id} with {len(payload)} profiles.")

    background_tasks.add_task(process_matching_pipeline, payload)

    return {"message": f"Matchmaking triggered for event {event_id}", "status": "processing"}


async def process_matching_pipeline(profiles: list[EnrichedProfilePayload]):
    """
    INTERNAL PIPELINE: 
    1. Send profiles to Vertex AI for Embeddings
    2. Cluster the Embeddings
    3. Send Clustered groups to Gemini for Icebreakers
    4. HTTP POST back to Spring Boot Webhook
    """
    logger.info("Starting background matchmaking pipeline...")
    
    # 1. Embed (STUB)
    for profile in profiles:
        emb = await ai_service.generate_vector_embeddings(profile.model_dump())
        # store or append to array

    # 2. Cluster (STUB)
    clusters = await ai_service.run_clustering_algorithm([])

    # 3. Icebreakers (STUB)
    icebreaker = await ai_service.generate_group_icebreakers([])

    # 4. Webhook to Spring Boot -> POST /api/v1/internal/groups/assignments
    # TODO: Implement Webhook POST logic using httpx
    logger.info("Matchmaking pipeline completed (STUB). Webhook would fire here.")
