package com.weave.dto.response;

import lombok.Builder;
import lombok.Singular;
import lombok.Value;

import java.util.List;
import java.util.UUID;

@Value
@Builder
public class UserProfileResponse {
    UUID id;
    String name;
    String email;
    String avatarUrl;
    String bio;
    String company;
    String jobTitle;

    @Singular
    List<LinkResponse> links;

    @Value
    @Builder
    public static class LinkResponse {
        String platform;
        String url;
    }
}
