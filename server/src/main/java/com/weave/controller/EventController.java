package com.weave.controller;

import com.weave.dto.request.EventRegistrationRequest;
import com.weave.dto.response.EventResponse;
import com.weave.service.EventService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/events")
@RequiredArgsConstructor
public class EventController {

    private final EventService eventService;

    @GetMapping
    public ResponseEntity<List<EventResponse>> getAllEvents() {
        return ResponseEntity.ok(eventService.getAllEvents());
    }

    @GetMapping("/{eventId}")
    public ResponseEntity<EventResponse> getEventDetails(@PathVariable UUID eventId) {
        return ResponseEntity.ok(eventService.getEventDetails(eventId));
    }

    @PostMapping("/{eventId}/register")
    public ResponseEntity<EventResponse> registerForEvent(
            @PathVariable UUID eventId,
            @RequestAttribute("userId") UUID userId, // Provided by JwtAuthenticationFilter
            @Valid @RequestBody EventRegistrationRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(eventService.registerForEvent(eventId, userId, request));
    }

    @PostMapping("/{eventId}/match")
    public ResponseEntity<Void> triggerManualMatchmaking(@PathVariable UUID eventId) {
        // AI INTEGRATION HANDOFF: Triggers EventService -> REST call to FastAPI Matchmaking
        eventService.triggerMatchmaking(eventId);
        return ResponseEntity.accepted().build();
    }
}
