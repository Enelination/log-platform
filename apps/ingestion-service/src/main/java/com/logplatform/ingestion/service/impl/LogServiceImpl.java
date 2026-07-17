package com.logplatform.ingestion.service.impl;

import com.logplatform.common.dto.LogRequest;
import com.logplatform.ingestion.producer.KafkaProducerService;
import com.logplatform.ingestion.service.LogService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class LogServiceImpl implements LogService {

    private final KafkaProducerService producer;

    @Override
    public void ingest(LogRequest request) {

        producer.publish(request);

    }
}
