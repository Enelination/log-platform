# Troubleshooting

---

## Overview

This document captures common issues encountered during the development of the Cloud-Native Distributed Logging Platform and the steps taken to resolve them.

The goal is to help developers quickly identify and fix similar problems when setting up or extending the platform.

---

# Processing Service Readiness Probe Failed

## Problem

The Processing Service pod continuously restarted and never reached the `Ready` state.

### Symptoms

- Pod stuck in `Running (0/1 Ready)`
- Readiness probe failed
- Kubernetes reported `Connection refused`

### Root Cause

The application was missing the `spring-boot-starter-web` dependency, preventing the embedded web server from starting.

### Solution

Add the Spring Boot Web dependency.

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

Rebuild the application and redeploy the service.

### Verification

```bash
kubectl get pods
kubectl logs <processing-service-pod>
```

The readiness probe should report the pod as `Ready`.

---

# Redis Authentication Failed

## Problem

The application failed to connect to Redis.

### Symptoms

Application logs displayed:

```text
NOAUTH Authentication required.
```

### Root Cause

The Redis password was configured in Kubernetes but was not supplied to the application.

### Solution

Retrieve the password from the Kubernetes Secret.

```bash
kubectl get secret redis \
-o jsonpath='{.data.redis-password}' | base64 --decode
```

Configure the application with the Redis password.

```yaml
spring:
  data:
    redis:
      password: ${SPRING_REDIS_PASSWORD}
```

Restart the application.

### Verification

Check the health endpoint.

```text
/actuator/health
```

Redis should report `UP`.

---

# Kafka Consumer Deserialization Error

## Problem

Messages were successfully published to Kafka but were never persisted to the database.

### Symptoms

Consumer logs displayed conversion errors similar to:

```text
Cannot convert from java.lang.String to LogRequest
```

### Root Cause

The Kafka consumer was configured to deserialize messages as plain strings instead of JSON objects.

### Solution

Configure the Kafka consumer to use the JSON deserializer.

```yaml
spring:
  kafka:
    consumer:
      value-deserializer: org.springframework.kafka.support.serializer.JsonDeserializer
```

Also configure the trusted package and default value type.

### Verification

Submit a new log entry.

Verify that the Processing Service consumes the message and persists it to PostgreSQL.

---

# Kubernetes Pod Not Starting

## Problem

A pod remained in the `Pending` state.

### Possible Causes

- Missing Persistent Volume
- Missing ConfigMap
- Missing Secret
- Insufficient resources

### Solution

Describe the pod.

```bash
kubectl describe pod <pod-name>
```

Review the Events section to identify the root cause.

---

# Database Connection Failed

## Problem

The application failed to connect to PostgreSQL.

### Symptoms

- Database connection timeout
- Authentication failure
- Startup failure

### Solution

Verify:

- PostgreSQL pod is running
- Database credentials are correct
- Service name is correct
- Database is accepting connections

Useful commands:

```bash
kubectl get pods
kubectl get svc
kubectl logs <postgres-pod>
```

---

# Service Not Accessible

## Problem

The API could not be reached.

### Solution

Verify the service exists.

```bash
kubectl get svc
```

Use port forwarding if required.

```bash
kubectl port-forward service/query-service 8080:8080
```

Then test:

```text
http://localhost:8080/api/v1/logs
```

---

# Useful Debugging Commands

View running pods.

```bash
kubectl get pods
```

View deployments.

```bash
kubectl get deployments
```

View services.

```bash
kubectl get services
```

Describe a pod.

```bash
kubectl describe pod <pod-name>
```

View application logs.

```bash
kubectl logs <pod-name>
```

Follow logs in real time.

```bash
kubectl logs -f <pod-name>
```

Restart a deployment.

```bash
kubectl rollout restart deployment <deployment-name>
```

---

# General Troubleshooting Checklist

Before investigating a problem, verify the following:

- Docker Desktop is running.
- Kind cluster is available.
- Kubernetes pods are healthy.
- Kafka is running.
- PostgreSQL is running.
- Redis is running.
- Application configuration is correct.
- Kubernetes Secrets and ConfigMaps are available.

---

# Summary

Most issues encountered during development can be resolved by checking application logs, Kubernetes events, and infrastructure health.

Using tools such as `kubectl logs`, `kubectl describe`, and Spring Boot Actuator significantly reduces troubleshooting time and helps identify root causes quickly.