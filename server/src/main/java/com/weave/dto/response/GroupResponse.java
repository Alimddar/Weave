package com.weave.dto.response;

import lombok.Builder;
import lombok.Singular;
import lombok.Value;

import java.util.List;
import java.util.UUID;

@Value
@Builder
public class GroupResponse {
    UUID id;
    String name;
    String aiMatchingReason;
    String icebreakerPrompt;

    @Singular
    List<UUID> memberIds;
}
