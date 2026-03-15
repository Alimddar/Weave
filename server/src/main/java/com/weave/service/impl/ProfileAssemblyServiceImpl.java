package com.weave.service.impl;

import com.weave.dto.internal.EnrichedProfilePayload;
import com.weave.dto.internal.GroupAssignmentPayload;
import com.weave.entity.*;
import com.weave.exception.ResourceNotFoundException;
import com.weave.repository.*;
import com.weave.service.ProfileAssemblyService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProfileAssemblyServiceImpl implements ProfileAssemblyService {

    private final EventRegistrationRepository registrationRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final GroupRepository groupRepository;
    private final GroupMemberRepository groupMemberRepository;
    private final IcebreakerRepository icebreakerRepository;

    @Override
    @Transactional(readOnly = true)
    public EnrichedProfilePayload assembleProfilePayload(String userId, String eventId) {
        
        EventRegistration registration = registrationRepository
                .findByEventIdAndUserId(UUID.fromString(eventId), UUID.fromString(userId))
                .orElseThrow(() -> new ResourceNotFoundException("Registration not found"));

        User user = registration.getUser();

        // Map the payload to send to FastAPI
        return EnrichedProfilePayload.builder()
                .userId(user.getId().toString())
                .eventId(registration.getEvent().getId().toString())
                .name(user.getName())
                .bio(user.getBio())
                .company(user.getCompany())
                .jobTitle(user.getJobTitle())
                .goals(registration.getGoals())
                .lookingFor(registration.getLookingFor())
                .offering(registration.getOffering())
                // In a real app we'd map ProjectShowcases and Links here too
                .build();
    }

    @Override
    @Transactional
    public void processMatchResults(GroupAssignmentPayload payload) {
        // FastAPI has finished matching and sent back the graph.
        // We must map this into the Group, GroupMember, and Icebreaker tables.
        
        Event event = eventRepository.findById(UUID.fromString(payload.getEventId()))
                .orElseThrow(() -> new ResourceNotFoundException("Event not found"));

        // Iterate through incoming AI groups
        payload.getGroups().forEach(aiGroup -> {
            
            // 1. Create the Group
            Group group = Group.builder()
                    .event(event)
                    .name(aiGroup.getName())
                    .aiMatchingReason(aiGroup.getAiMatchingReason())
                    .build();
            Group savedGroup = groupRepository.save(group);

            // 2. Map Users to GroupMembers
            List<GroupMember> members = aiGroup.getUserIds().stream().map(uId -> {
                User user = userRepository.findById(UUID.fromString(uId))
                        .orElseThrow(() -> new ResourceNotFoundException("Matched user not found"));
                return GroupMember.builder()
                        .group(savedGroup)
                        .user(user)
                        .build();
            }).collect(Collectors.toList());
            
            groupMemberRepository.saveAll(members);

            // 3. Save the Icebreaker
            if (aiGroup.getIcebreaker() != null) {
                Icebreaker icebreaker = Icebreaker.builder()
                        .group(savedGroup)
                        .promptText(aiGroup.getIcebreaker().getPromptText())
                        .aiReasoning(aiGroup.getIcebreaker().getAiReasoning())
                        .build();
                icebreakerRepository.save(icebreaker);
            }
        });
        
        // Mark all registrations for this event as matched
        List<EventRegistration> registrations = registrationRepository.findByEventId(event.getId());
        registrations.forEach(reg -> reg.setIsMatched(true));
        registrationRepository.saveAll(registrations);
    }
}
