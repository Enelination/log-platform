package com.logplatform.ingestion.producer;

import com.logplatform.common.constants.KafkaTopics;
import com.logplatform.common.dto.LogRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class KafkaProducerServiceImpl implements KafkaProducerService {

    private final KafkaTemplate<String, LogRequest> kafkaTemplate;

    @Override
    public void publish(LogRequest request) {

        kafkaTemplate.send(KafkaTopics.APPLICATION_LOGS, request)
                .whenComplete((result, ex) -> {

                    if (ex != null) {
                        System.err.println("Failed to publish message to Kafka");
                        ex.printStackTrace();
                    } else {
                        System.out.println(
                                "Published to topic="
                                        + result.getRecordMetadata().topic()
                                        + ", partition="
                                        + result.getRecordMetadata().partition()
                                        + ", offset="
                                        + result.getRecordMetadata().offset()
                        );
                    }

                });
    }
}
