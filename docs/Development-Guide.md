# Development Guide

---

## Overview

This guide explains how to set up, build, and run the Cloud-Native Distributed Logging Platform in a local development environment.

By following this guide, you will deploy the complete platform, including all microservices and supporting infrastructure, using Docker and Kubernetes (Kind).

---

## Prerequisites

Ensure the following tools are installed before proceeding.

| Tool | Recommended Version |
|------|----------------------|
| Java | 21 or later |
| Maven | 3.9+ |
| Docker Desktop | Latest |
| kubectl | Latest |
| Kind | Latest |
| Git | Latest |

Verify your installation.

```bash
java --version
mvn --version
docker --version
kubectl version --client
kind version
git --version
```

---

## Clone the Repository

Clone the project from GitHub.

```bash
git clone <repository-url>
cd log-platform
```

---

## Project Structure

```text
log-platform/
│
├── apps/
│   ├── ingestion-service
│   ├── processing-service
│   └── query-service
│
├── common/
│
├── infrastructure/
│
├── docs/
│
└── pom.xml
```

---

## Build the Project

Build all modules using Maven.

```bash
mvn clean install
```

This command compiles the project, runs tests, and packages each service.

---

## Start Docker

Ensure Docker Desktop is running before creating the Kubernetes cluster.

Verify Docker.

```bash
docker ps
```

---

## Create the Kind Cluster

Create a local Kubernetes cluster.

```bash
kind create cluster --name log-platform
```

Verify the cluster.

```bash
kubectl cluster-info
kubectl get nodes
```

---

## Deploy the Infrastructure

Deploy the supporting services.

Example:

- Apache Kafka
- PostgreSQL
- Redis

Apply the Kubernetes manifests.

```bash
kubectl apply -f infrastructure/
```

Verify the pods.

```bash
kubectl get pods
```

Wait until all infrastructure components are running.

---

## Deploy the Microservices

Deploy the application services.

```bash
kubectl apply -f apps/
```

Verify the deployments.

```bash
kubectl get deployments
kubectl get pods
kubectl get services
```

---

## Verify the Platform

Check that all pods are running.

```bash
kubectl get pods
```

Expected components include:

- ingestion-service
- processing-service
- query-service
- kafka
- postgresql
- redis

---

## Access the APIs

If required, use port forwarding.

Example:

```bash
kubectl port-forward service/query-service 8080:8080
```

The API becomes available at:

```text
http://localhost:8080
```

---

## Test Log Ingestion

Submit a sample log.

```http
POST /api/v1/logs
```

Example request body:

```json
{
  "serviceName": "user-service",
  "level": "INFO",
  "message": "User logged in successfully",
  "traceId": "abc123",
  "environment": "development"
}
```

A successful request should return an HTTP success response and the log will be processed asynchronously.

---

## Verify Stored Logs

Retrieve all logs.

```http
GET /api/v1/logs
```

You should receive a JSON response containing the stored log entries.

---

## Useful Commands

View running pods.

```bash
kubectl get pods
```

View services.

```bash
kubectl get services
```

View deployments.

```bash
kubectl get deployments
```

View logs.

```bash
kubectl logs <pod-name>
```

Describe a resource.

```bash
kubectl describe pod <pod-name>
```

Delete the Kind cluster.

```bash
kind delete cluster --name log-platform
```

---

## Troubleshooting

If a service fails to start:

- Check the pod status.
- View the application logs.
- Verify Kubernetes events.
- Ensure Docker Desktop is running.
- Confirm all infrastructure services are healthy before deploying the microservices.

Refer to the **Troubleshooting** guide for detailed solutions to common issues.

---

## Summary

You now have a complete local development environment for the Cloud-Native Distributed Logging Platform.

The platform can be built, deployed, tested, and debugged entirely on a local Kubernetes cluster, providing a consistent environment for development before deployment to production.