package com.logplatform.common.dto;

import com.logplatform.common.enums.Environment;
import com.logplatform.common.enums.LogLevel;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.Instant;

@Data
public class LogRequest {

    @NotBlank
    private String serviceName;

    @NotNull
    private LogLevel level;

    @NotBlank
    private String message;

    @NotNull
    private Environment environment;

    private String hostname;

    private String traceId;

    @NotNull
    private Instant timestamp;
}
