package com.weave.controller;

import com.weave.dto.response.GroupResponse;
import com.weave.service.GroupService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/events/{eventId}/groups")
@RequiredArgsConstructor
public class GroupController {

    private final GroupService groupService;

    @GetMapping("/my-group")
    public ResponseEntity<GroupResponse> getMyGroup(
            @PathVariable UUID eventId,
            @RequestAttribute("userId") UUID userId) {
        return ResponseEntity.ok(groupService.getGroupForUser(eventId, userId));
    }
}
