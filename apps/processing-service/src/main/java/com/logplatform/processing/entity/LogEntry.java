package com.logplatform.processing.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(name = "logs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LogEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String serviceName;

    private String level;

    @Column(length = 5000)
    private String message;

    private String environment;

    private String hostname;

    private String traceId;

    private Instant  timestamp;
}
