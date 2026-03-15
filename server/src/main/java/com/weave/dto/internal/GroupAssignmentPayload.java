package com.weave.dto.internal;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.Builder;
import lombok.Singular;
import lombok.Value;

import java.util.List;

@Value
@Builder
public class GroupAssignmentPayload {

    @NotBlank
    String eventId;

    @Valid
    @NotEmpty
    @Singular
    List<GroupPayload> groups;

    @Value
    @Builder
    public static class GroupPayload {
        @NotBlank
        String name;

        @NotBlank
        String aiMatchingReason;

        @NotEmpty
        @Singular
        List<String> userIds;

        @Valid
        IcebreakerPayload icebreaker;
    }

    @Value
    @Builder
    public static class IcebreakerPayload {
        @NotBlank
        String promptText;

        @NotBlank
        String aiReasoning;
    }
}
