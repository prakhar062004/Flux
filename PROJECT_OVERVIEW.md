# Flux – AWS Cloud Cost Optimization Platform

## 1. Project Overview

Flux is a cloud cost optimization platform that connects to an AWS account, scans cloud resources, identifies potentially unused or underutilized resources, and provides recommendations to help reduce unnecessary cloud spending.

## 2. Problem Statement

AWS users may continue paying for resources that are no longer needed or are not being used efficiently.

Examples:
- Unattached EBS volumes.
- Unassociated Elastic IP addresses.
- EC2 instances with consistently low CPU utilization.
- Potentially unused load balancers.
- Old EBS snapshots that need review.

Flux helps users identify these resources and understand possible optimization opportunities.

## 3. Main Features

1. Google OAuth authentication.
2. Secure AWS account connection.
3. AWS resource scanning.
4. Resource utilization analysis.
5. Optimization recommendations.
6. Cost estimation.
7. Dashboard and visualizations.
8. Scan history.

Flux will recommend actions. It will never automatically delete AWS resources.

## 4. Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Axios
- Recharts

### Backend
- Node.js
- Express.js
- JavaScript
- AWS SDK for JavaScript v3

### Database
- PostgreSQL
- Prisma ORM

### Authentication
- Google OAuth 2.0
- Secure backend-managed sessions

### Cloud and DevOps
- AWS IAM
- Amazon EC2
- Amazon EBS
- Amazon CloudWatch
- Docker
- Docker Compose
- Git and GitHub

## 5. High-Level Architecture

User
  |
  v
React Frontend
  |
  v
Node.js + Express Backend
  |
  +---- PostgreSQL Database
  |
  +---- AWS STS / IAM
             |
             v
       AWS SDK
             |
             v
       AWS Resources
       - EC2
       - EBS
       - Elastic IP
       - Snapshots
       - Load Balancers
       - NAT Gateways

## 6. Main Development Stages

1. Project overview, architecture and planning.
2. Development environment setup.
3. GitHub repository and initial structure.
4. React frontend initialization.
5. Express backend initialization.
6. PostgreSQL configuration.
7. Google OAuth authentication.
8. User management and protected routes.
9. AWS IAM and account connection.
10. AWS SDK integration.
11. EC2 resource scanning.
12. EBS and other resource scanning.
13. Resource analysis and detection rules.
14. Cost estimation.
15. Dashboard implementation.
16. Scan history and background jobs.
17. Dockerization.
18. Local integration testing.
19. AWS EC2 deployment.
20. Final testing, documentation and resume preparation.

## 7. Budget Rules

- Use existing AWS credits and eligible free allowances.
- Avoid unnecessary paid AWS services.
- Check potential charges before creating cloud resources.
- Never expose or commit AWS credentials.
- Use read-only AWS permissions for scanning.
- Never assume that a service is free or that credits cover every charge.

## 8. Final Goal

Build a functional, secure and Dockerized AWS Cloud Cost Optimization Platform with a publicly accessible deployment if it is feasible within the existing AWS credits.