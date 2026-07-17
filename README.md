# Cloud-Native Distributed Logging Platform

> A production-inspired, event-driven distributed logging platform built with **Spring Boot, Apache Kafka, PostgreSQL, Redis, Docker, and Kubernetes**.

![Java](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.x-brightgreen)
![Kafka](https://img.shields.io/badge/Kafka-Event_Driven-black)
![Kubernetes](https://img.shields.io/badge/Kubernetes-Kind-blue)
![Docker](https://img.shields.io/badge/Docker-Containerized-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue)
![Redis](https://img.shields.io/badge/Redis-Cache-red)

---

# Table of Contents

- Introduction
- Why Build This Platform?
- Project Goals
- Features
- System Architecture
- Request Flow
- Technology Stack
- Project Structure
- Microservices Overview
- Running the Project
- Testing the Platform
- Screenshots
- Roadmap
- License

---

# Introduction

Modern applications generate thousands—or even millions—of log events every day.

In production environments, simply writing logs to a file is no longer sufficient.

Organizations require a centralized platform capable of:

- Receiving logs from multiple applications
- Processing logs asynchronously
- Storing logs efficiently
- Searching logs quickly
- Scaling horizontally
- Remaining fault tolerant

This project demonstrates how such a platform can be built using modern cloud-native technologies.

Rather than relying on managed cloud services such as Amazon CloudWatch, Datadog, Splunk, or the ELK Stack, this project focuses on understanding the underlying architecture by implementing each component from scratch.

The result is a modular, event-driven logging platform that can later be migrated to managed cloud services such as:

- Amazon MSK
- Amazon RDS
- Amazon ElastiCache
- Amazon EKS

---

# Why Build This Platform?

Many cloud providers offer fully managed logging solutions.

For example:

| Cloud Provider | Logging Service |
|---------------|-----------------|
| AWS | CloudWatch Logs |
| Azure | Azure Monitor |
| Google Cloud | Cloud Logging |
| Datadog | Log Management |
| Elastic | Elasticsearch + Kibana |

While these services are excellent for production workloads, they abstract away the internal mechanics.

This project was built to understand:

- Event-driven architectures
- Apache Kafka
- Distributed microservices
- Message queues
- Redis caching
- PostgreSQL persistence
- Kubernetes deployments
- Health monitoring
- Service communication
- Cloud-native application design

The objective is educational while remaining production-inspired.

---

# Project Goals

The platform aims to demonstrate:

- Microservices Architecture
- Event-Driven Processing
- Horizontal Scalability
- Loose Coupling
- Fault Tolerance
- Kubernetes Deployment
- Containerization
- Health Monitoring
- Database Persistence
- Distributed Caching

---

# Features

Current implementation includes:

## Ingestion Service

- REST API
- Receives application logs
- Publishes messages to Kafka
- Input validation
- Asynchronous communication

---

## Processing Service

- Kafka Consumer
- Processes incoming events
- Persists logs into PostgreSQL
- Stores recent logs in Redis
- Health monitoring via Spring Boot Actuator

---

## Query Service

Provides REST APIs for retrieving logs.

Current endpoints include:

- Get all logs
- Get log by ID
- Search by Service Name
- Search by Log Level
- Search by Environment
- Search by Trace ID
- Search by Time Range
- Full-text Message Search

---

# System Architecture

```text
                        Client
                           │
                           │ REST
                           ▼
                +----------------------+
                | Ingestion Service    |
                +----------------------+
                           │
                           │ Publish Event
                           ▼
                     Apache Kafka
                           │
                           │ Consume Event
                           ▼
                +----------------------+
                | Processing Service   |
                +----------------------+
                    │             │
                    │             │
                    ▼             ▼
            PostgreSQL         Redis
                    │
                    │
                    ▼
              +---------------+
              | Query Service |
              +---------------+
                    │
                    ▼
                REST API
```

---

# Request Flow

A typical request follows this sequence:

```
Application

↓

POST /api/v1/logs

↓

Ingestion Service

↓

Kafka Topic

↓

Processing Service

↓

PostgreSQL

↓

Redis Cache

↓

Query Service

↓

GET /api/v1/logs
```

This architecture provides loose coupling between producers and consumers while allowing each service to scale independently.

---

# Technology Stack

## Backend

- Java 21
- Spring Boot 3
- Spring Web
- Spring Data JPA
- Spring Kafka
- Spring Data Redis
- Spring Boot Actuator

---

## Messaging

Apache Kafka

Used for:

- Event Streaming
- Decoupling Services
- Reliable Message Delivery

---

## Database

PostgreSQL

Stores processed application logs.

---

## Cache

Redis

Used for caching recently processed log events.

---

## Containerization

Docker

Each microservice is packaged as an independent Docker image.

---

## Orchestration

Kubernetes (Kind)

Resources include:

- Deployments
- Services
- ConfigMaps
- StatefulSets
- Health Probes

---

# Project Structure

```text
log-platform/

├── apps/
│
│   ├── ingestion-service/
│   │
│   ├── processing-service/
│   │
│   └── query-service/
│
├── common/
│
├── infrastructure/
│   ├── kafka/
│   ├── postgres/
│   ├── redis/
│   └── kubernetes/
│
├── docs/
│
└── README.md
```

---

# Microservices Overview

## Ingestion Service

Responsible for receiving logs from client applications.

Responsibilities:

- Validate request
- Publish event to Kafka
- Return HTTP 202 Accepted

---

## Processing Service

Consumes Kafka events.

Responsibilities:

- Deserialize messages
- Transform DTO into Entity
- Save to PostgreSQL
- Cache recent log in Redis

---

## Query Service

Provides search capabilities.

Responsibilities:

- Retrieve logs
- Filter logs
- Search logs
- Return REST responses

---

# Running the Project

> **Note:** Detailed installation and deployment instructions will be provided in the Deployment Guide. The following commands assume all prerequisites have already been installed.

### Build the project

```bash
mvn clean package
```

### Build Docker images

```bash
docker build -t ingestion-service:1.0.0 apps/ingestion-service

docker build -t processing-service:1.0.0 apps/processing-service

docker build -t query-service:1.0.0 apps/query-service
```

### Load images into Kind

```bash
kind load docker-image ingestion-service:1.0.0 --name log-platform

kind load docker-image processing-service:1.0.0 --name log-platform

kind load docker-image query-service:1.0.0 --name log-platform
```

### Restart Deployments

```bash
kubectl rollout restart deployment ingestion-service -n log-platform

kubectl rollout restart deployment processing-service -n log-platform

kubectl rollout restart deployment query-service -n log-platform
```

---

# Testing the Platform

### Send a log

```bash
curl -X POST http://localhost:8080/api/v1/logs \
-H "Content-Type: application/json" \
-d '{
  "serviceName":"payment-service",
  "level":"INFO",
  "message":"Payment completed",
  "environment":"DEV",
  "hostname":"payment-pod-1",
  "traceId":"xyz789",
  "timestamp":"2026-07-16T16:55:00Z"
}'
```

---

### Retrieve all logs

```bash
curl http://localhost:8082/api/v1/logs
```

---

### Search by Service

```bash
curl http://localhost:8082/api/v1/logs/service/payment-service
```

---

### Search by Log Level

```bash
curl http://localhost:8082/api/v1/logs/level/INFO
```

---

### Search by Environment

```bash
curl http://localhost:8082/api/v1/logs/environment/DEV
```

---

### Search by Trace ID

```bash
curl http://localhost:8082/api/v1/logs/trace/xyz789
```

---

### Full-text Search

```bash
curl "http://localhost:8082/api/v1/logs/search?keyword=payment"
```

---

# Screenshots

The following screenshots can be added to enhance the documentation.

## Overall Architecture

> Insert image here

```
docs/images/architecture.png
```

---

## Kubernetes Pods

> Insert image here

```
docs/images/kubectl-get-pods.png
```

---

## Kafka Cluster

> Insert image here

```
docs/images/kafka-cluster.png
```

---

## PostgreSQL Data

> Insert image here

```
docs/images/postgres-data.png
```

---

## Query Service Response

> Insert image here

```
docs/images/query-api.png
```

---

# Roadmap

Upcoming features include:

- Pagination
- Sorting
- Combined Search Filters
- JWT Authentication
- API Gateway
- Prometheus Metrics
- Grafana Dashboards
- OpenTelemetry
- Helm Charts
- GitHub Actions CI/CD
- Terraform
- Amazon EKS Deployment
- Amazon MSK
- Amazon RDS
- Amazon ElastiCache
- CloudWatch Integration

---

# License

This project is released under the MIT License.
