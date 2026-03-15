package com.weave.service;

import com.weave.dto.request.EventRegistrationRequest;
import com.weave.dto.response.EventResponse;

import java.util.List;
import java.util.UUID;

public interface EventService {
    
    /**
     * Retrieves all active events.
     */
    List<EventResponse> getAllEvents();

    /**
     * Retrieves details for a specific event.
     */
    EventResponse getEventDetails(UUID eventId);

    /**
     * Registers a user for an event and triggers the AI intent analysis.
     * 
     * AI INTEGRATION HANDOFF: Inside this implementation, after saving the EventRegistration,
     * the service must drop the `EnrichedProfilePayload` onto the Pub/Sub topic 
     * (or call FastAPI directly) to begin background Vertex AI embedding generation.
     */
    EventResponse registerForEvent(UUID eventId, UUID userId, EventRegistrationRequest request);

    /**
     * Triggers the group matching algorithm for a specific event.
     * 
     * AI INTEGRATION HANDOFF: This method will make an internal HTTP call via WebClient 
     * to the FastAPI `/ai/v1/match-groups` endpoint.
     */
    void triggerMatchmaking(UUID eventId);
}
