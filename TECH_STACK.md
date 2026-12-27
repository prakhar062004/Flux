# Flux – Technology Stack and Decisions

## 1. Frontend

| Technology | Purpose | Why We Use It |
|---|---|---|
| React.js | Build user interface | Component-based frontend development |
| Vite | Development and build tool | Fast development server |
| JavaScript | Programming language | Used across frontend and backend |
| Tailwind CSS | Styling | Build responsive interfaces quickly |
| React Router | Page navigation | Manage application routes |
| Axios | API communication | Send HTTP requests to backend |
| Recharts | Data visualization | Display AWS scan results through charts |

## 2. Backend

| Technology | Purpose | Why We Use It |
|---|---|---|
| Node.js | JavaScript runtime | Run JavaScript on the server |
| Express.js | Backend framework | Create REST APIs |
| AWS SDK v3 | AWS communication | Retrieve AWS resource information |

## 3. Database

| Technology | Purpose | Why We Use It |
|---|---|---|
| PostgreSQL | Database | Store users, AWS accounts, scans and findings |
| Prisma | ORM | Communicate with PostgreSQL using JavaScript |

## 4. Authentication

| Technology | Purpose |
|---|---|
| Google OAuth 2.0 | Allow users to sign in using Google |
| Secure HTTP-only cookies | Protect session information |

## 5. Cloud and DevOps

| Technology | Purpose |
|---|---|
| AWS IAM | Secure AWS account access |
| AWS STS | Obtain temporary credentials through role assumption |
| Amazon EC2 | Run the deployed application |
| Amazon EBS | Store EC2 block-storage volumes |
| Amazon CloudWatch | Retrieve resource utilization metrics |
| Docker | Package application components |
| Docker Compose | Run multiple containers together |
| Git | Track source-code changes |
| GitHub | Host the project repository |

## 6. Budget Decisions

- Use free and open-source development tools.
- Use existing AWS credits and eligible free allowances.
- Avoid unnecessary AWS infrastructure.
- Do not create NAT Gateways or paid load balancers for the initial deployment.
- Check costs before creating cloud resources.
- Keep PostgreSQL locally in Docker during development unless a later deployment decision justifies another option.

## 7. Architecture Decision

Flux will initially use a simple monolithic backend architecture.

The frontend, backend and database will be separate components, but we will avoid unnecessary microservices.

This keeps development, testing and deployment manageable for a student project.