package com.weave.service.impl;

import com.weave.dto.request.UpdateProfileRequest;
import com.weave.dto.response.UserProfileResponse;
import com.weave.entity.ExternalLink;
import com.weave.entity.User;
import com.weave.exception.ResourceNotFoundException;
import com.weave.repository.UserRepository;
import com.weave.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Override
    @Transactional(readOnly = true)
    public UserProfileResponse getUserProfile(UUID userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + userId));

        return toResponse(user);
    }

    @Override
    @Transactional
    public UserProfileResponse updateUserProfile(UUID userId, UpdateProfileRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + userId));

        user.setBio(request.getBio());
        user.setCompany(request.getCompany());
        user.setJobTitle(request.getJobTitle());

        // Update External Links mapping
        user.getExternalLinks().clear();
        if (request.getLinks() != null) {
            request.getLinks().forEach(link -> {
                user.getExternalLinks().add(ExternalLink.builder()
                        .user(user)
                        .platform(link.getPlatform())
                        .url(link.getUrl())
                        .build());
            });
        }

        User savedUser = userRepository.save(user);
        return toResponse(savedUser);
    }

    @Override
    @Transactional
    public void deleteUser(UUID userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + userId));
        userRepository.delete(user);
    }

    /**
     * Manual mapper fallback: Maps Entity to Response DTO.
     */
    private UserProfileResponse toResponse(User user) {
        return UserProfileResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .bio(user.getBio())
                .company(user.getCompany())
                .jobTitle(user.getJobTitle())
                .avatarUrl(user.getAvatarUrl())
                .links(user.getExternalLinks().stream()
                        .map(link -> UserProfileResponse.LinkResponse.builder()
                                .platform(link.getPlatform())
                                .url(link.getUrl())
                                .build())
                        .collect(Collectors.toList()))
                .build();
    }
}
