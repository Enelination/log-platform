package com.logplatform.processing.service.impl;

import com.logplatform.common.dto.LogRequest;
import com.logplatform.processing.entity.LogEntry;
import com.logplatform.processing.repository.LogRepository;
import com.logplatform.processing.service.ProcessingService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ProcessingServiceImpl implements ProcessingService {

    private final LogRepository repository;
    private final StringRedisTemplate redisTemplate;

    @Override
    public void process(LogRequest request) {

        LogEntry entry = LogEntry.builder()
                .serviceName(request.getServiceName())
                .level(request.getLevel().name())
                .message(request.getMessage())
                .environment(request.getEnvironment().name())
                .hostname(request.getHostname())
                .traceId(request.getTraceId())
                .timestamp(request.getTimestamp())
                .build();

        repository.save(entry);

        redisTemplate.opsForValue().set(
                "log:" + entry.getId(),
                entry.getMessage()
        );
    }
}
