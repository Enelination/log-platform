# System Architecture

---

## Overview

The Cloud-Native Distributed Logging Platform is built using a microservices architecture designed to collect, process, store, and retrieve application logs in a scalable and reliable manner.

Instead of writing logs directly to a database, the platform uses an event-driven architecture where log events are first published to Apache Kafka. This decouples log producers from consumers, allowing each service to scale independently while improving resilience and fault tolerance.

The platform currently consists of three Spring Boot microservices supported by Apache Kafka, PostgreSQL, Redis, Docker, and Kubernetes (Kind).

---

## High-Level Architecture

The platform follows the request flow below.

```text
                    Client Application
                           │
                           ▼
                 Ingestion Service
                           │
                           ▼
                    Apache Kafka
                           │
                           ▼
                 Processing Service
                   │              │
                   ▼              ▼
             PostgreSQL         Redis
                   │
                   ▼
                Query Service
                   │
                   ▼
                 REST API
```

> 📷 Screenshot Placeholder
>
> Suggested image: `images/architecture.png`

---

## Request Flow

The lifecycle of a log entry follows these steps:

1. A client application sends a log event to the Ingestion Service.
2. The Ingestion Service validates the request.
3. The log event is published to the Kafka topic.
4. The Processing Service consumes the event from Kafka.
5. The log is persisted to PostgreSQL.
6. Frequently accessed data may be cached in Redis.
7. The Query Service retrieves logs from the database (and cache where applicable).
8. The client receives the requested log data through the REST API.

---

# Components

---

## Ingestion Service

### Purpose

The Ingestion Service acts as the entry point into the logging platform.

### Responsibilities

- Expose REST endpoints for log ingestion
- Validate incoming requests
- Publish log events to Apache Kafka

### Technologies

- Spring Boot
- Spring Web
- Spring Kafka

### Endpoint

```http
POST /api/v1/logs
```

> 📷 Screenshot Placeholder
>
> Suggested image: `images/ingestion-service.png`

---

## Apache Kafka

### Purpose

Apache Kafka serves as the messaging backbone of the platform.

Instead of sending logs directly to the database, log events are first published to Kafka, enabling asynchronous communication between services.

### Topic

```text
application-logs
```

### Responsibilities

- Receive log events from the Ingestion Service
- Store messages until they are consumed
- Deliver messages to the Processing Service

### Why Kafka?

- Loose coupling between services
- High throughput
- Fault tolerance
- Independent service scaling
- Durable message storage

---

## Processing Service

### Purpose

The Processing Service consumes log events from Kafka and processes them before persistence.

### Responsibilities

- Consume Kafka messages
- Validate incoming events
- Persist logs to PostgreSQL
- Cache data in Redis (where applicable)

### Technologies

- Spring Boot
- Spring Kafka
- Spring Data JPA
- Redis

> 📷 Screenshot Placeholder
>
> Suggested image: `images/processing-service.png`

---

## PostgreSQL

### Purpose

PostgreSQL serves as the primary persistent data store for application logs.

### Responsibilities

- Store processed log events
- Support querying and filtering
- Provide long-term persistence

### Current Table

```text
logs
```

### Example Fields

- id
- timestamp
- serviceName
- level
- message
- traceId
- environment

---

## Redis

### Purpose

Redis provides fast, in-memory data storage for frequently accessed log information.

### Responsibilities

- Cache frequently requested logs
- Improve API response times
- Reduce database load

### Example Cache Key

```text
log:{id}
```

---

## Query Service

### Purpose

The Query Service exposes REST APIs for retrieving stored logs.

### Responsibilities

- Retrieve logs from PostgreSQL
- Use Redis where appropriate
- Support searching and filtering

### Available Endpoints

```http
GET /api/v1/logs
GET /api/v1/logs/{id}
GET /api/v1/logs/service/{serviceName}
GET /api/v1/logs/level/{level}
GET /api/v1/logs/environment/{environment}
GET /api/v1/logs/trace/{traceId}
GET /api/v1/logs/search?keyword=
GET /api/v1/logs/timerange?from=&to=
```

> 📷 Screenshot Placeholder
>
> Suggested image: `images/query-service.png`

---

# Design Decisions

---

## Why Apache Kafka?

Kafka was selected to decouple the Ingestion Service from the Processing Service.

Instead of writing directly to the database, logs are published as events, allowing services to operate independently and improving scalability and resilience.

### Benefits

- Loose coupling
- High throughput
- Message durability
- Horizontal scalability

---

## Why PostgreSQL?

PostgreSQL was selected as the primary database because it provides reliable transactional storage, powerful querying capabilities, and excellent support for structured data.

### Benefits

- ACID compliance
- Mature ecosystem
- Powerful SQL support
- Reliable persistence

---

## Why Redis?

Redis was introduced to improve read performance by caching frequently accessed log data.

### Benefits

- Extremely fast reads
- Reduced database load
- Low latency

---

## Why Kubernetes?

Kubernetes provides a consistent platform for deploying and managing containerized applications.

### Benefits

- Container orchestration
- Automatic restarts
- Service discovery
- Horizontal scaling
- Self-healing

---

## Current Deployment

The platform is currently deployed locally using Kind (Kubernetes in Docker).

```text
Kind Cluster
│
├── Ingestion Service
├── Processing Service
├── Query Service
├── Apache Kafka
├── PostgreSQL
└── Redis
```


---

## Future Production Architecture

T

---

## Summary

The platform adopts a cloud-native, event-driven architecture that separates log ingestion, processing, storage, and retrieval into independent services.

By leveraging Apache Kafka for asynchronous messaging, PostgreSQL for persistent storage, Redis for caching, and Kubernetes for orchestration, the system is designed to be scalable, resilient, and easy to extend.

This architecture forms the foundation for future enhancements such as authentication, monitoring, observability, CI/CD pipelines, and deployment to Amazon Web Services.