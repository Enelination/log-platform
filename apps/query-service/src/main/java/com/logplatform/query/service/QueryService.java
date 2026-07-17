package com.logplatform.query.service;

import com.logplatform.query.entity.LogEntry;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface QueryService {

    List<LogEntry> findAll();

    Optional<LogEntry> findById(Long id);

    List<LogEntry> findByService(String serviceName);

    List<LogEntry> findByLevel(String level);

    List<LogEntry> findByEnvironment(String environment);

    List<LogEntry> findByTraceId(String traceId);

    List<LogEntry> findByTimeRange(
            Instant from,
            Instant to
    );

    List<LogEntry> search(String keyword);

}
