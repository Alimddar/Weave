package com.weave.service.impl;

import com.weave.dto.response.GroupResponse;
import com.weave.entity.GroupMember;
import com.weave.exception.ResourceNotFoundException;
import com.weave.repository.GroupMemberRepository;
import com.weave.service.GroupService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class GroupServiceImpl implements GroupService {

    private final GroupMemberRepository groupMemberRepository;

    @Override
    @Transactional(readOnly = true)
    public GroupResponse getGroupForUser(UUID eventId, UUID userId) {
        
        GroupMember membership = groupMemberRepository.findByUserIdAndGroupEventId(userId, eventId)
                .orElseThrow(() -> new ResourceNotFoundException("No group assignment found for user " + userId + " at event " + eventId));

        return GroupResponse.builder()
                .id(membership.getGroup().getId())
                .name(membership.getGroup().getName())
                .aiMatchingReason(membership.getGroup().getAiMatchingReason())
                .icebreakerPrompt(membership.getGroup().getIcebreaker() != null ? membership.getGroup().getIcebreaker().getPromptText() : null)
                // In a real app we would map the other members here
                .build();
    }
}
