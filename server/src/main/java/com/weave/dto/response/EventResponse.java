package com.weave.dto.response;

import lombok.Builder;
import lombok.Value;

import java.time.Instant;
import java.util.UUID;

@Value
@Builder
public class EventResponse {
    UUID id;
    String name;
    String description;
    Instant startTime;
    Instant endTime;
    Integer maxGroupSize;
}
