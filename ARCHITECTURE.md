# Flux – System Architecture

## 1. Architecture Diagram

```mermaid
flowchart TD
    U[User] --> F[React Frontend]
    F --> B[Node.js + Express Backend]

    B --> DB[(PostgreSQL Database)]

    B --> AUTH[Google OAuth]
    B --> STS[AWS STS / IAM]

    STS --> SDK[AWS SDK v3]
    SDK --> EC2[EC2 Instances]
    SDK --> EBS[EBS Volumes]
    SDK --> EIP[Elastic IPs]
    SDK --> SNAP[EBS Snapshots]
    SDK --> LB[Load Balancers]
    SDK --> NAT[NAT Gateways]

    B --> ANALYSIS[Resource Analysis Engine]
    ANALYSIS --> DB
    B --> F
</mermaid>
```

## 2. How the System Works

1. The user opens the React application.
2. The user signs in using Google OAuth.
3. The frontend communicates with the Express backend through REST APIs.
4. The backend securely manages the user's session.
5. The user connects an AWS account using an IAM role.
6. AWS STS provides temporary credentials after role assumption.
7. AWS SDK uses those credentials to read AWS resource information.
8. The backend analyzes the collected information.
9. Scan results and recommendations are stored in PostgreSQL.
10. The frontend retrieves the results and displays them on the dashboard.

## 3. Security

- AWS scanning uses read-only permissions.
- Temporary AWS credentials are used instead of permanent access keys.
- Authentication is managed by the backend.
- User data is isolated.
- Flux does not automatically delete AWS resources.