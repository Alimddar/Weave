package com.weave.dto.request;

import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class EventRegistrationRequest {

    @Size(max = 1000)
    private String goals;

    @Size(max = 1000)
    private String lookingFor;

    @Size(max = 1000)
    private String offering;
}
