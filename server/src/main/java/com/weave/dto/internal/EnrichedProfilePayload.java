package com.weave.dto.internal;

import lombok.Builder;
import lombok.Singular;
import lombok.Value;

import java.util.List;

@Value
@Builder
public class EnrichedProfilePayload {
    String userId;
    String eventId;
    String name;
    String bio;
    String company;
    String jobTitle;
    String goals;
    String lookingFor;
    String offering;

    @Singular
    List<String> skills;

    @Singular
    List<ExternalLinkPayload> links;

    @Singular
    List<ProjectShowcasePayload> projects;

    @Value
    @Builder
    public static class ExternalLinkPayload {
        String platform;
        String url;
    }

    @Value
    @Builder
    public static class ProjectShowcasePayload {
        String title;
        String description;
    }
}
