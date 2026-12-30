export const projects = [
  {
    slug: "aws-two-tier-web-database",
    number: "01",
    title: "AWS Two-Tier Web & Database Server",
    category: "AWS · Networking · Linux",
    status: "Completed lab",
    featured: true,
    summary:
      "A two-tier deployment separating a public PHP web server from a private MySQL database server inside an AWS VPC.",
    overview:
      "This project demonstrates how to separate an application tier from a database tier and control communication between them using private networking and security groups.",
    problem:
      "A web application should not expose its database directly to the public internet. The database tier needs to accept traffic only from the application server, while the web tier remains reachable by users.",
    solution:
      "Deployed Apache and PHP on a public EC2 instance and MySQL on a separate private EC2 instance. Configured VPC networking, routing, NAT access for private resources, and security-group rules restricting MySQL traffic to the web tier.",
    architecture: [
      "Internet user",
      "Public subnet — EC2 web server (Apache + PHP)",
      "Private subnet — EC2 database server (MySQL)",
    ],
    architectureImage:
      "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/architecture/architecture.svg",
    highlights: [
      "Separated web and database tiers across public and private subnets.",
      "Configured VPC routing and NAT Gateway connectivity.",
      "Restricted inbound MySQL TCP 3306 access using security groups.",
      "Created a host-restricted, read-only database user named student_reader.",
      "Imported the university database schema and verified remote queries.",
      "Validated the full browser-to-PHP-to-MySQL request flow.",
    ],
    stack: ["AWS EC2", "VPC", "Public & private subnets", "NAT Gateway", "Security Groups", "Linux", "Apache", "PHP", "MySQL"],
    lessons: [
      "Why databases should remain private and accept only necessary inbound traffic.",
      "How subnet routing and NAT affect private-instance connectivity.",
      "How MySQL bind addresses, users, host restrictions and grants work together.",
      "How to troubleshoot connectivity across application and database tiers.",
    ],
    repo: "https://github.com/abhi1036/aws-two-tier-web-database",
    gallery: [
      { title: "VPC and subnets", src: "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/screenshots/01-vpc-and-subnets.webp" },
      { title: "EC2 instances", src: "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/screenshots/02-ec2-instances.webp" },
      { title: "Security groups", src: "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/screenshots/03-security-groups.webp" },
      { title: "Web application", src: "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/screenshots/04-web-application.webp" },
      { title: "Database records", src: "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/screenshots/05-database-records.webp" },
      { title: "Private connectivity", src: "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/screenshots/06-private-connectivity.webp" },
      { title: "Route tables", src: "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/screenshots/07-route-tables.webp" },
    ],
  },
  {
    slug: "aws-high-availability-web-app",
    number: "02",
    title: "AWS High Availability Web Application",
    category: "AWS · High Availability · Operations",
    status: "Completed lab",
    featured: true,
    summary:
      "A scalable web application architecture using an Application Load Balancer and EC2 Auto Scaling.",
    overview:
      "Designed and deployed a marketplace-style web application across EC2 instances, with an Application Load Balancer distributing incoming HTTP traffic.",
    problem:
      "A single web server can become a point of failure and may struggle when traffic increases. The application needs health checks and the ability to scale across instances.",
    solution:
      "Used a Launch Template and Auto Scaling Group behind an Application Load Balancer. Configured target-group health checks and integrated supporting services for storage, database, monitoring and auditing.",
    architecture: [
      "Users",
      "Application Load Balancer",
      "Target Group",
      "Auto Scaling Group",
      "EC2 web instances",
    ],
    architectureImage:
      "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/architecture.png",
    highlights: [
      "Created a custom VPC with public subnets and internet routing.",
      "Configured EC2 Launch Templates and an Auto Scaling Group.",
      "Registered instances behind an Application Load Balancer.",
      "Configured target-group health checks and HTTP listener routing.",
      "Practiced Amazon RDS for MySQL and supporting AWS services.",
      "Configured CloudWatch alarms, SNS notifications and CloudTrail auditing.",
    ],
    stack: ["AWS EC2", "ALB", "Target Groups", "Auto Scaling", "Launch Templates", "VPC", "RDS", "S3", "CloudWatch", "SNS", "CloudTrail"],
    lessons: [
      "How load balancers route requests to healthy targets.",
      "How Auto Scaling maintains the desired EC2 capacity.",
      "How security groups and subnet routing affect application availability.",
      "How monitoring and audit services support operations.",
    ],
    repo: "https://github.com/abhi1036/aws-high-availability-web-app",
    gallery: [
      { title: "Marketplace homepage", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/01-marketplace-homepage.png" },
      { title: "Application Load Balancer", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/02-application-load-balancer.png" },
      { title: "Healthy target group", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/03-target-group-healthy.png" },
      { title: "EC2 instances", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/04-ec2-instances.png" },
      { title: "Traffic distribution", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/05-traffic-distribution.png" },
      { title: "Auto Scaling Group", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/06-auto-scaling-group.png" },
      { title: "Launch Template", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/07-launch-template.png" },
      { title: "RDS MySQL database", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/08-rds-mysql-database.png" },
      { title: "S3 buckets", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/10-s3-buckets.png" },
      { title: "CloudWatch dashboard", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/12-cloudwatch-dashboard.png" },
    ],
  },
  {
    slug: "nexus-ai",
    number: "03",
    title: "Nexus AI — Multi-Model AI Workspace",
    category: "AI · Backend · Cloud",
    status: "Deployed",
    featured: true,
    summary:
      "A multi-model AI workspace that intelligently routes prompts to suitable language models, streams responses and manages persistent conversations.",
    overview:
      "Designed and deployed Nexus AI as a unified AI workspace. Rather than relying on a single model, the platform classifies incoming tasks, selects an appropriate NVIDIA-hosted model and uses fallback handling when a provider request is unavailable.",
    problem:
      "Different AI tasks have different model requirements, and relying on one model can lead to poor task fit, unnecessary latency or failed requests when a provider is unavailable. Users also need a consistent workspace for conversations across sessions.",
    solution:
      "Built a React and Vite frontend backed by a Python FastAPI service. The backend integrates with NVIDIA's API, classifies prompts, selects models from a registry, streams responses using server-sent events and applies task-aware fallback logic. PostgreSQL stores user and conversation data, with SQLAlchemy and Alembic supporting persistence and schema migrations.",
    architecture: [
      "User interacts with the React + Vite chat interface",
      "FastAPI backend authenticates requests and manages conversations",
      "Task classifier and model selector choose an NVIDIA-hosted model",
      "NVIDIA API executes the request with streaming and fallback handling",
      "PostgreSQL persists users, sessions and conversation history",
    ],
    highlights: [
      "Built an intelligent routing flow using task classification, a model registry and model selection.",
      "Integrated multiple NVIDIA-hosted models through the NVIDIA API.",
      "Implemented task-aware fallback handling for unavailable or overloaded models.",
      "Streamed generated responses to the frontend using server-sent events.",
      "Implemented user authentication, email verification and persistent chat sessions.",
      "Used PostgreSQL, SQLAlchemy and Alembic for data persistence and database migrations.",
      "Added per-user chat rate limiting and automated backend tests.",
      "Deployed the frontend and backend as separate services.",
    ],
    stack: [
      "React",
      "Vite",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "NVIDIA API",
      "SSE",
      "Cloudflare Pages",
      "Oracle Cloud",
    ],
    lessons: [
      "How to design a model-agnostic AI application with provider abstraction.",
      "How task classification and model selection can coordinate multiple AI models.",
      "How to handle provider failures with task-aware fallback strategies.",
      "How to stream AI responses between a backend and browser client.",
      "How authentication, rate limiting and persistent sessions support a multi-user application.",
      "How to deploy and operate a frontend and API as separate services.",
    ],
    repo: "https://github.com/abhi1036/nexus-ai",
    frontendRepo: "https://github.com/abhi1036/nexus-ai-frontend",
    liveDemo: "https://www.nexus-ai-nv.run.place/",
    galleryTitle: "Actual application screenshots",
    galleryNote: "Captured from the deployed Nexus AI application.",
    gallery: [
      {
        title: "Chat response",
        src: "/images/nexus-ai/chat-response.webp",
      },
      {
        title: "Welcome workspace",
        src: "/images/nexus-ai/welcome-workspace.webp",
      },
      {
        title: "Mobile sidebar",
        src: "/images/nexus-ai/mobile-sidebar.webp",
      },
    ],
  },
  {
    slug: "aws-serverless-visitor-counter",
    number: "06",
    title: "AWS Serverless Visitor Counter",
    category: "AWS · Serverless · Cloud",
    status: "Deployed",
    featured: true,
    summary:
      "A live visitor counter combining an EC2-hosted website with API Gateway, AWS Lambda and DynamoDB for serverless count updates.",
    overview:
      "Built and deployed a visitor counter that serves a static frontend from an Amazon Linux EC2 instance running Apache, while API Gateway exposes a public HTTP endpoint that invokes Lambda to atomically increment a persistent DynamoDB counter.",
    problem:
      "A static website cannot maintain a shared visitor total on its own. The project needed a lightweight backend that could update a persistent count safely across concurrent requests and expose it to a browser-based frontend.",
    solution:
      "Hosted the website on EC2 with Apache. Created a DynamoDB table for the counter, a least-privilege Lambda execution role, and a Python 3.13 Lambda function that uses DynamoDB UpdateItem with an atomic ADD operation. Connected the function through an API Gateway HTTP API route and configured CORS for the website origin.",
    architecture: [
      "Visitor opens the website hosted on Amazon EC2",
      "Apache serves the HTML, CSS and JavaScript frontend",
      "Browser sends GET /count to API Gateway HTTP API",
      "API Gateway invokes the Python 3.13 Lambda function",
      "Lambda atomically increments the visitor_count item in DynamoDB",
      "Lambda returns the updated count to the browser",
    ],
    highlights: [
      "Launched an Amazon Linux 2023 EC2 instance and hosted the frontend with Apache HTTP Server.",
      "Configured a public subnet, automatic public IPv4 assignment, route table and Internet Gateway.",
      "Created an on-demand DynamoDB table using a string partition key.",
      "Implemented an atomic DynamoDB ADD update to avoid lost increments during concurrent requests.",
      "Created a dedicated Lambda execution role with CloudWatch logging and table-scoped DynamoDB permissions.",
      "Deployed a Python 3.13 Lambda function and verified it with a direct invocation.",
      "Created an API Gateway HTTP API with a GET /count route and automatic prod stage deployment.",
      "Configured CORS and Lambda invocation permission for API Gateway.",
      "Connected the browser frontend to the live API and verified the displayed visitor count.",
    ],
    stack: [
      "AWS EC2",
      "Amazon Linux 2023",
      "Apache",
      "AWS Lambda",
      "Python 3.13",
      "API Gateway HTTP API",
      "Amazon DynamoDB",
      "IAM",
      "CloudWatch Logs",
      "AWS CLI",
      "JavaScript",
      "HTML",
      "CSS",
    ],
    lessons: [
      "How to serve a static website from an EC2 instance and diagnose document-root and connectivity issues.",
      "How API Gateway HTTP APIs integrate with Lambda using proxy integration.",
      "How atomic DynamoDB updates preserve a counter under concurrent requests.",
      "How Lambda execution roles and resource-scoped IAM policies control service access.",
      "How browser CORS rules affect frontend-to-API requests.",
      "How to troubleshoot deployment issues across the frontend, API Gateway, Lambda and database layers.",
    ],
    repo: "https://github.com/atulkamble/lambda-visitor-counter",
    liveDemo: "http://16.179.153.58/",
    galleryTitle: "Live deployed application",
    galleryNote: "Screenshot captured from the running visitor counter. The live demo uses the EC2 public IPv4 address and may change if the instance is stopped and restarted.",
    gallery: [
      {
        title: "Visitor Counter — live deployment",
        src: "/images/aws-visitor-counter.webp",
      },
    ],
  },
  {
    slug: "terraguard-climate-risk-tracker",
    number: "04",
    title: "TerraGuard — Climate Risk Tracker",
    category: "Web · Geospatial · NASA",
    status: "Completed",
    featured: false,
    summary:
      "A climate-risk tracking experience combining geospatial visualization with NASA data.",
    overview:
      "Built as part of NASA Space Apps Challenge 2025, TerraGuard brings climate-related data into an interactive map-based experience.",
    problem:
      "Climate and environmental information can be difficult to explore when data is spread across sources and presented without geographic context.",
    solution:
      "Developed a React interface with Leaflet mapping and a Node.js backend, integrating the NASA POWER API for climate data.",
    architecture: ["React frontend", "Node.js backend", "NASA POWER API", "Leaflet map"],
    highlights: [
      "Built an interactive map interface using Leaflet.",
      "Integrated climate data from NASA POWER API.",
      "Connected frontend and backend services.",
      "Participated in NASA Space Apps Challenge 2025.",
    ],
    stack: ["React", "Node.js", "Leaflet", "NASA POWER API", "JavaScript"],
    lessons: [
      "Working with external APIs and structured data.",
      "Building map-based interfaces and geospatial interactions.",
      "Collaborating and delivering within a hackathon environment.",
    ],
    repo: "",
  },
  {
    slug: "linux-administration-labs",
    number: "05",
    title: "Linux Administration Labs",
    category: "Linux · System Administration",
    status: "Ongoing practice",
    featured: false,
    summary:
      "Hands-on Linux practice covering users, groups, permissions, SSH, processes and basic server operations.",
    overview:
      "A collection of practical labs used to build confidence with Linux administration and server troubleshooting.",
    problem:
      "Cloud infrastructure depends on operating-system fundamentals. Understanding Linux administration is essential for deploying and maintaining workloads.",
    solution:
      "Practiced Linux commands and administration workflows in Ubuntu on WSL, including permissions, user and group management, SSH and shell scripting.",
    architecture: ["Windows host", "WSL 2", "Ubuntu Linux environment", "Command-line administration"],
    highlights: [
      "Practiced Linux filesystem navigation and command-line tools.",
      "Managed users, groups and file permissions.",
      "Worked with SSH connectivity and key-based access.",
      "Created and executed shell scripts for administration tasks.",
      "Practiced troubleshooting common Linux environment issues.",
    ],
    stack: ["Linux", "Ubuntu", "WSL 2", "Bash", "SSH", "Git"],
    lessons: [
      "How Linux permissions and ownership control access.",
      "How users and groups support system administration.",
      "How SSH enables secure remote administration.",
      "How shell scripts automate repeatable tasks.",
    ],
    repo: "https://github.com/abhi1036/linux-administration-labs",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
