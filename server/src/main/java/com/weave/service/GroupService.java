package com.weave.service;

import com.weave.dto.response.GroupResponse;

import java.util.UUID;

public interface GroupService {
    
    /**
     * Retrieves the specific group a user was assigned to for an event.
     */
    GroupResponse getGroupForUser(UUID eventId, UUID userId);

}
