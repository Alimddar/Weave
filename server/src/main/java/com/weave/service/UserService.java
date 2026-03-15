package com.weave.service;

import com.weave.dto.request.UpdateProfileRequest;
import com.weave.dto.response.UserProfileResponse;

import java.util.UUID;

public interface UserService {
    
    /**
     * Retrieves a user's rich profile by their ID.
     */
    UserProfileResponse getUserProfile(UUID userId);

    /**
     * Updates a user's rich profile (bio, links, showcases).
     */
    UserProfileResponse updateUserProfile(UUID userId, UpdateProfileRequest request);
    
    /**
     * Deletes a user account and cascades to all related data.
     */
    void deleteUser(UUID userId);
}
