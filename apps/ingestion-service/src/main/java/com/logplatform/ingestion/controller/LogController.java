package com.logplatform.ingestion.controller;

import com.logplatform.common.dto.LogRequest;
import com.logplatform.ingestion.service.LogService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;

@RestController
@RequestMapping("/api/v1/logs")
public class LogController {

    private final LogService logService;

    public LogController(LogService logService) {
        this.logService = logService;
    }

    @PostMapping
    public ResponseEntity<Void> ingest(@Valid @RequestBody LogRequest request) {

        logService.ingest(request);

        return ResponseEntity.accepted().build();
    }

}
