package com.logplatform.query.controller;

import com.logplatform.query.entity.LogEntry;
import com.logplatform.query.service.QueryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;

@RestController
@RequestMapping("/api/v1/logs")
@RequiredArgsConstructor
public class LogQueryController {

    private final QueryService queryService;

    @GetMapping
    public List<LogEntry> findAll() {
        return queryService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<LogEntry> findById(@PathVariable Long id) {

        return queryService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());

    }

    @GetMapping("/service/{serviceName}")
    public List<LogEntry> findByService(
            @PathVariable String serviceName) {

        return queryService.findByService(serviceName);

    }

    @GetMapping("/level/{level}")
    public List<LogEntry> findByLevel(
            @PathVariable String level) {

        return queryService.findByLevel(level);

    }

    @GetMapping("/environment/{environment}")
    public List<LogEntry> findByEnvironment(
            @PathVariable String environment) {

        return queryService.findByEnvironment(environment);

    }

    @GetMapping("/trace/{traceId}")
    public List<LogEntry> findByTraceId(
            @PathVariable String traceId) {

        return queryService.findByTraceId(traceId);

    }

    @GetMapping("/search")
    public List<LogEntry> search(
            @RequestParam String keyword) {

        return queryService.search(keyword);

    }

    @GetMapping("/timerange")
    public List<LogEntry> findByTimeRange(
            @RequestParam Instant from,
            @RequestParam Instant to) {

        return queryService.findByTimeRange(from, to);

    }

}
