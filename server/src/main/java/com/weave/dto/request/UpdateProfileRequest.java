package com.weave.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.ArrayList;
import java.util.List;

@Data
public class UpdateProfileRequest {

    @Size(max = 1000)
    private String bio;

    @Size(max = 255)
    private String company;

    @Size(max = 255)
    private String jobTitle;

    @Valid
    private List<LinkRequest> links = new ArrayList<>();

    @Data
    public static class LinkRequest {

        @NotBlank
        @Size(max = 100)
        private String platform;

        @NotBlank
        @Size(max = 500)
        private String url;
    }
}
