package com.weave.service.impl;

import com.weave.dto.request.EventRegistrationRequest;
import com.weave.dto.response.EventResponse;
import com.weave.entity.Event;
import com.weave.entity.EventRegistration;
import com.weave.entity.User;
import com.weave.exception.ResourceNotFoundException;
import com.weave.repository.EventRegistrationRepository;
import com.weave.repository.EventRepository;
import com.weave.repository.UserRepository;
import com.weave.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EventServiceImpl implements EventService {

    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final EventRegistrationRepository registrationRepository;

    @Override
    @Transactional(readOnly = true)
    public List<EventResponse> getAllEvents() {
        return eventRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public EventResponse getEventDetails(UUID eventId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found: " + eventId));
        return toResponse(event);
    }

    @Override
    @Transactional
    public EventResponse registerForEvent(UUID eventId, UUID userId, EventRegistrationRequest request) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found: " + eventId));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + userId));

        // Prevent duplicate registrations
        if (registrationRepository.findByEventIdAndUserId(eventId, userId).isPresent()) {
            throw new IllegalStateException("User already registered for this event.");
        }

        EventRegistration registration = EventRegistration.builder()
                .event(event)
                .user(user)
                .goals(request.getGoals())
                .lookingFor(request.getLookingFor())
                .offering(request.getOffering())
                .isMatched(false)
                .build();

        registrationRepository.save(registration);

        // TODO: AI INTEGRATION HANDOFF
        // Trigger ProfileAssemblyService.assembleProfilePayload(userId, eventId)
        // Then publish the EnrichedProfilePayload to GCP Pub/Sub or FastAPI directly.
        // e.g. pubSubPublisherService.publishProfile(payload);

        return toResponse(event);
    }

    @Override
    @Transactional
    public void triggerMatchmaking(UUID eventId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found: " + eventId));
        
        // TODO: AI INTEGRATION HANDOFF
        // Make an async HTTP POST call via Spring WebClient to the FastAPI Matchmaking endpoint:
        // POST http://weave-fastapi:8000/ai/v1/match-groups
        // Body: { "eventId": eventId.toString() }
    }

    private EventResponse toResponse(Event event) {
        return EventResponse.builder()
                .id(event.getId())
                .name(event.getName())
                .description(event.getDescription())
                .startTime(event.getStartTime())
                .endTime(event.getEndTime())
                .maxGroupSize(event.getMaxGroupSize())
                .build();
    }
}
