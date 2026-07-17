package com.logplatform.ingestion.producer;

import com.logplatform.common.dto.LogRequest;

public interface KafkaProducerService {

    void publish(LogRequest request);

}
