package com.logplatform.processing.consumer;

import com.logplatform.common.constants.KafkaTopics;
import com.logplatform.common.dto.LogRequest;
import com.logplatform.processing.service.ProcessingService;
import lombok.RequiredArgsConstructor;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class KafkaConsumerServiceImpl {

    private final ProcessingService processingService;

    @KafkaListener(
            topics = KafkaTopics.APPLICATION_LOGS,
            groupId = "processing-service"
    )
    public void consume(LogRequest request) {

        processingService.process(request);

    }
}
