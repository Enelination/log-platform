package com.logplatform.query.service.impl;

import com.logplatform.query.entity.LogEntry;
import com.logplatform.query.repository.LogRepository;
import com.logplatform.query.service.QueryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class QueryServiceImpl implements QueryService {

    private final LogRepository repository;

    @Override
    public List<LogEntry> findAll() {
        return repository.findAll();
    }

    @Override
    public Optional<LogEntry> findById(Long id) {
        return repository.findById(id);
    }

    @Override
    public List<LogEntry> findByService(String serviceName) {
        return repository.findByServiceName(serviceName);
    }

    @Override
    public List<LogEntry> findByLevel(String level) {
        return repository.findByLevel(level);
    }

    @Override
    public List<LogEntry> findByEnvironment(String environment) {
        return repository.findByEnvironment(environment);
    }

    @Override
    public List<LogEntry> findByTraceId(String traceId) {
        return repository.findByTraceId(traceId);
    }

    @Override
    public List<LogEntry> findByTimeRange(Instant from, Instant to) {
        return repository.findByTimestampBetween(from, to);
    }

    @Override
    public List<LogEntry> search(String keyword) {
        return repository.findByMessageContainingIgnoreCase(keyword);
    }

}
