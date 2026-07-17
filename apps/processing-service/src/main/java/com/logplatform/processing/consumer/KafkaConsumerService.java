package com.logplatform.processing.consumer;

import com.logplatform.common.dto.LogRequest;

public interface KafkaConsumerService {

    void consume(LogRequest log);

}
