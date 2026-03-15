package com.weave.service;

import com.weave.dto.internal.EnrichedProfilePayload;
import com.weave.dto.internal.GroupAssignmentPayload;

public interface ProfileAssemblyService {
    
    /**
     * Responsible for taking a bare EventRegistration and expanding it into the full 
     * EnrichedProfilePayload (User + Links + Projects + Goals) to feed the AI model.
     */
    EnrichedProfilePayload assembleProfilePayload(String userId, String eventId);

    /**
     * Internal webhook receiver. Called by FastAPI once the AI clustering 
     * has generated the final Icebreakers and Groups. 
     */
    void processMatchResults(GroupAssignmentPayload payload);
}
