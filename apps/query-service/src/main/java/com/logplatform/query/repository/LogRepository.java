package com.logplatform.query.repository;

import com.logplatform.query.entity.LogEntry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.Instant;
import java.util.List;

public interface LogRepository extends JpaRepository<LogEntry, Long> {

    List<LogEntry> findByServiceName(String serviceName);

    List<LogEntry> findByLevel(String level);

    List<LogEntry> findByEnvironment(String environment);

    List<LogEntry> findByTraceId(String traceId);

    List<LogEntry> findByTimestampBetween(
            Instant from,
            Instant to
    );

    List<LogEntry> findByMessageContainingIgnoreCase(String keyword);

}
