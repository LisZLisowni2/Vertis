# Architecture

```mermaid
flowchart TD
    subgraph K8S[Kubernetes]
        Frontend --> Backend
        Backend --> Redis[(Redis)]
        Backend --> PostgreSQL[(PostgreSQL)]
        Backend --> Object[(Object Storage)]
    end

    Users --> Ingress
    Ingress --> Frontend
```
