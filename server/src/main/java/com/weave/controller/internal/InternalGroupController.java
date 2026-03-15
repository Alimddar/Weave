package com.weave.controller.internal;

import com.weave.dto.internal.GroupAssignmentPayload;
import com.weave.service.ProfileAssemblyService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/internal/groups")
@RequiredArgsConstructor
public class InternalGroupController {

    private final ProfileAssemblyService profileAssemblyService;

    /**
     * Webhook accessed exclusively by the FastAPI matchmaking worker.
     * Protected by the ServiceTokenValidator in the Spring Security filter chain.
     */
    @PostMapping("/assignments")
    public ResponseEntity<Void> receiveMatchResults(
            @Valid @RequestBody GroupAssignmentPayload payload) {
        profileAssemblyService.processMatchResults(payload);
        return ResponseEntity.ok().build();
    }
}
