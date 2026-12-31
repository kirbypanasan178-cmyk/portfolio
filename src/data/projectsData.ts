import { projectImages } from "./projectImages";

export type ProjectCategory = "Full-Stack Dev" | "QA & Internship";

export type ProjectDetail = {
  slug: string;
  title: string;
  shortTitle: string;
  featured?: boolean;
  website?: string;
  repoUrl?: string;
  subtitle: string;
  category: ProjectCategory;
  qaBadge: string;
  verificationSummary: string;
  architectureSummary: string;
  description: string;
  thumbnail: string;
  shortTags: string[];
  tags: string[];
  overview: string;
  purpose: string;
  role: {
    title: string;
    summary: string;
  };
  techStack: {
    frontend: string[];
    backend: string[];
    qaAndDeployment: string[];
  };
  keyFeatures: string[];
  technicalChallenges: {
    title: string;
    description: string;
  }[];
  architecture: string[];
  screenshots?: {
    label: string;
    src: string;
  }[];
  whatILearned: string;
  futureImprovements: string[];
};

export const projectsData: Record<string, ProjectDetail> = {
  "pharmacy-e-commerce-system": {
    slug: "pharmacy-e-commerce-system",
    title: "PharmaLink — Pharmacy E-Commerce System",
    shortTitle: "PharmaLink E-Commerce",
    featured: true,
    website: "https://pharmacy-system-nine.vercel.app",
    repoUrl: "https://github.com/kirbypanasan178-cmyk",
    subtitle: "MERN · TypeScript · Freelance Project",
    category: "Full-Stack Dev",
    qaBadge: "QA Verified · Jest + Postman",
    verificationSummary: "Jest Unit & API Suite · Postman",
    architectureSummary: "Layered REST API + Redis Cache",
    description:
      "Full-stack B2B pharmacy ordering and admin platform with real inventory tracking, PayPal & PayMongo/GCash payments, Redis idempotency, and sales analytics.",
    thumbnail: projectImages.ecommerce.thumbnail,
    shortTags: ["MERN", "TypeScript", "Redux Toolkit", "Redis", "PayMongo", "Jest"],
    tags: [
      "JWT auth & HttpOnly refresh cookies",
      "RESTful API development",
      "Redis caching & order idempotency",
      "Payment gateways (PayPal, PayMongo)",
      "Unit & API testing (Jest, Postman)",
      "Cloud media storage (Cloudinary)",
    ],
    overview:
      "PharmaLink is a full-stack B2B pharmacy ordering platform built for pharmacy owners to purchase medicines from wholesalers. The system streamlines account verification, inventory browsing, secure multi-provider checkout, and admin order analytics.",
    purpose:
      "Digitize medicine ordering between suppliers and pharmacies while engineering production-grade authentication, idempotent payment processing, and verifiable backend test coverage.",
    role: {
      title: "Full-Stack Dev & QA Analyst",
      summary:
        "Designed the UI, engineered the Express/MongoDB backend APIs, implemented JWT refresh-token auth and PayPal/PayMongo webhooks, wrote Jest unit and API tests, and verified end-to-end checkout flows via Postman.",
    },
    techStack: {
      frontend: ["React", "TypeScript", "Redux Toolkit", "RTK Query", "CSS Modules"],
      backend: ["Node.js", "Express", "MongoDB", "Redis", "JWT Auth", "REST API"],
      qaAndDeployment: ["Jest", "Postman", "Vercel", "Render", "Cloudinary"],
    },
    keyFeatures: [
      "Email & business permit verification",
      "Secure JWT + HttpOnly refresh token auth",
      "Role-based authorization (Admin / Pharmacy)",
      "Real-time product inventory management",
      "Shopping cart & idempotent checkout",
      "Order tracking & history",
      "PayPal payment integration",
      "GCash / PayMongo webhook integration",
      "Admin dashboard & sales analytics",
      "Responsive layout across devices",
    ],
    technicalChallenges: [
      {
        title: "Authentication & Session Security",
        description:
          "Implemented JWT access tokens paired with HttpOnly refresh cookies and verified token rotation & expiry edge cases in Jest.",
      },
      {
        title: "Redis Caching & Order Idempotency",
        description:
          "Used Redis to cache frequently queried analytics and enforce idempotency keys preventing duplicate order submissions on network retries.",
      },
      {
        title: "Async Payment Webhooks",
        description:
          "Integrated PayPal and PayMongo/GCash APIs with signature validation and tested asynchronous webhook failure/retry flows in Postman.",
      },
      {
        title: "Production Deployment & CORS",
        description:
          "Configured secure cross-origin cookies, HTTPS headers, and environment isolation across Vercel and Render.",
      },
    ],
    architecture: [
      "RESTful API with layered service architecture",
      "Redis caching & idempotency guard layer",
      "Modular React components with RTK Query caching",
      "Automated Jest test suite + Postman API collections",
    ],
    screenshots: [
      { label: "Dashboard", src: projectImages.ecommerce.dashboard },
      { label: "Product Catalog", src: projectImages.ecommerce.product },
      { label: "Checkout Flow", src: projectImages.ecommerce.checkout },
      { label: "Order History", src: projectImages.ecommerce.orderHistory },
      { label: "Order Management", src: projectImages.ecommerce.orderManagement },
      { label: "Product Management", src: projectImages.ecommerce.productManagement },
      { label: "Login", src: projectImages.ecommerce.login },
    ],
    whatILearned:
      "Building PharmaLink end-to-end solidified how production authentication, Redis idempotency, third-party payment webhooks, and writing Jest/Postman tests alongside features prevent regressions before deployment.",
    futureImprovements: [
      "Real-time WebSocket order notifications",
      "Automated PDF invoice generation",
      "SMS order status alerts",
      "Multi-warehouse stock allocation",
      "Playwright E2E browser regression suite",
    ],
  },

  "smart-irrigation-monitoring-system": {
    slug: "smart-irrigation-monitoring-system",
    title: "Smart Irrigation & Monitoring System",
    shortTitle: "Smart Irrigation & Monitoring",
    repoUrl: "https://github.com/kirbypanasan178-cmyk",
    subtitle: "IoT · .NET MAUI · Thesis Project",
    category: "Full-Stack Dev",
    qaBadge: "Field Tested · Sensor QA",
    verificationSummary: "Multi-Crop Field & Sensor QA",
    architectureSummary: "IoT Sensor Nodes + Firebase Sync",
    description:
      "IoT-connected irrigation platform with an Android .NET MAUI app for real-time soil moisture monitoring and automated threshold-based watering.",
    thumbnail: projectImages.monitoring.thumbnail,
    shortTags: ["IoT", "C#", ".NET MAUI", "Firebase", "ESP32"],
    tags: [
      "IoT hardware-software integration",
      "Real-time sensor data pipeline",
      "Android mobile app (.NET MAUI)",
      "Automated threshold irrigation",
      "Field reliability & sensor calibration QA",
    ],
    overview:
      "A thesis system combining IoT field hardware with an Android mobile app to monitor and automate irrigation for potato, radish, and cabbage crops. Soil moisture, temperature, and humidity sensors stream live readings to a microcontroller that triggers watering automatically.",
    purpose:
      "Eliminate manual watering guesswork on small farms by giving farmers real-time visibility into field conditions and automated threshold-based irrigation.",
    role: {
      title: "Full-Stack / IoT & QA Analyst",
      summary:
        "Built the .NET MAUI Android monitoring app, wrote sensor firmware and irrigation control logic, connected Firebase Realtime Database sync, and validated sensor accuracy across multiple crop cycles.",
    },
    techStack: {
      frontend: [".NET MAUI", "XAML Layouts", "Real-Time Charts"],
      backend: ["C#", "Arduino / ESP32 Firmware", "Firebase Realtime DB", "REST / MQTT"],
      qaAndDeployment: ["Sensor Calibration QA", "Field Connectivity Testing", "On-Device Deployment"],
    },
    keyFeatures: [
      "Real-time soil moisture, temperature & humidity monitoring",
      "Automated irrigation based on per-crop sensor thresholds",
      "Manual override controls from mobile app",
      "Historical sensor data logging",
      "Per-crop profiles (potato, radish, cabbage)",
      "Push alerts for abnormal field readings",
      "Live dashboard with historical usage charts",
    ],
    technicalChallenges: [
      {
        title: "Sensor Accuracy & Calibration",
        description:
          "Calibrated moisture sensors across varying soil types and ran repeated dry/wet boundary tests to prevent false irrigation triggers.",
      },
      {
        title: "Unstable Field Connectivity",
        description:
          "Engineered resilient sync between microcontroller and Firebase so readings recover cleanly after intermittent mobile network drops.",
      },
      {
        title: "Power & Duty Cycle Optimization",
        description:
          "Tuned microcontroller polling intervals and sleep cycles to extend runtime on constrained field power sources.",
      },
      {
        title: "Per-Crop Automation Logic",
        description:
          "Verified hysteresis thresholds per crop type to prevent rapid pump cycling and balance over-watering vs. drought stress.",
      },
    ],
    architecture: [
      "IoT sensor nodes reporting to central ESP32/Arduino controller",
      "Firebase Realtime Database sync between hardware and Android app",
      "Event-driven threshold irrigation triggers with manual override",
      "Modular .NET MAUI mobile client",
    ],
    screenshots: [
      { label: "Home Dashboard", src: projectImages.monitoring.home },
      { label: "Crop Overview", src: projectImages.monitoring.home3 },
      { label: "Water Usage", src: projectImages.monitoring.waterUsage },
      { label: "Water Usage Detail", src: projectImages.monitoring.waterUsage2 },
      { label: "Cabbage History", src: projectImages.monitoring.cabbageHistory },
    ],
    whatILearned:
      "Bridging embedded hardware with a mobile app taught me how to test for real-world physical edge cases—noisy sensor readings, intermittent field connectivity, and power constraints.",
    futureImprovements: [
      "Solar-powered field sensor nodes",
      "Weather API integration for predictive watering",
      "Multi-field farm support",
      "SMS fallback alerts for offline areas",
    ],
  },

  "coffee-shop-pos-inventory-system": {
    slug: "coffee-shop-pos-inventory-system",
    title: "Coffee Shop POS & Inventory System",
    shortTitle: "Coffee Shop POS",
    repoUrl: "https://github.com/kirbypanasan178-cmyk",
    subtitle: "C# · WinForms · Freelance Project",
    category: "Full-Stack Dev",
    qaBadge: "Atomic Stock Verified",
    verificationSummary: "SQL Transaction & Edge-Case QA",
    architectureSummary: "Layered Desktop App + MySQL",
    description:
      "Desktop point-of-sale and inventory management system handling order entry, receipt printing, atomic stock deduction, and daily/monthly sales reporting.",
    thumbnail: projectImages.coffeeShop.thumbnail,
    shortTags: ["C#", "WinForms", "MySQL", "SQL Transactions"],
    tags: [
      "Point-of-sale order processing",
      "Real-time inventory tracking",
      "Normalized MySQL schema design",
      "Atomic stock deduction & receipt printing",
    ],
    overview:
      "A desktop POS and inventory system built for a local coffee shop, replacing manual logbooks with structured order entry, automated stock deduction, receipt generation, and sales analytics.",
    purpose:
      "Give staff a fast, dependable checkout workflow while keeping inventory counts synchronized with every sale to eliminate paper-log discrepancies.",
    role: {
      title: "Full-Stack Desktop & QA Developer",
      summary:
        "Designed the normalized MySQL database schema, built the WinForms POS interface, implemented transactional stock deduction, and tested checkout/refund edge cases.",
    },
    techStack: {
      frontend: ["Windows Forms (WinForms)", "Custom POS Controls"],
      backend: ["C# (.NET)", "MySQL", "Parameterized SQL Queries"],
      qaAndDeployment: ["Transaction Integrity Testing", "Local Desktop Deployment"],
    },
    keyFeatures: [
      "Fast order entry & checkout workflow",
      "Receipt generation & printing",
      "Real-time inventory tracking",
      "Automatic atomic stock deduction on sale",
      "Low-stock alert indicators",
      "Daily, weekly, and monthly sales reports",
      "Product & category management",
      "Staff login accounts",
    ],
    technicalChallenges: [
      {
        title: "Atomic Inventory Synchronization",
        description:
          "Wrapped checkout and stock updates in SQL transactions so partial failures roll back cleanly and never cause mismatched stock counts.",
      },
      {
        title: "Relational Database Design",
        description:
          "Normalized MySQL tables linking products, categories, transactions, and stock movements for accurate historical auditing.",
      },
      {
        title: "Sales Aggregation Accuracy",
        description:
          "Verified daily, weekly, and monthly revenue aggregation queries against edge-case orders, discounts, and zero-sale days.",
      },
    ],
    architecture: [
      "Layered desktop architecture (UI, business logic, data access)",
      "Normalized MySQL relational database",
      "Transactional stock & order processing",
    ],
    screenshots: [
      { label: "POS Menu", src: projectImages.coffeeShop.menu },
      { label: "Inventory Management", src: projectImages.coffeeShop.inventory },
      { label: "Sales History", src: projectImages.coffeeShop.history },
    ],
    whatILearned:
      "Strengthened my grasp of relational schema design, transactional integrity, and verifying financial/inventory calculations against real operational edge cases.",
    futureImprovements: [
      "Cloud sync for multi-branch stores",
      "Barcode scanner integration",
      "Customer loyalty program",
      "Web-based POS migration",
    ],
  },

  "qa-office": {
    slug: "qa-office",
    title: "QA-Office — AI-Powered QA Automation Workspace",
    shortTitle: "QA-Office",
    featured: true,
    subtitle: "PERN · Next.js · Personal Project (Internship)",
    category: "QA & Internship",
    qaBadge: "AI QA Pipeline · Playwright E2E",
    verificationSummary: "Playwright E2E & Automated Reports",
    architectureSummary: "7-Step AI Agent QA Pipeline (PERN)",
    description:
      "Personal QA engineering workspace built during my internship that orchestrates AI agents across a 7-step pipeline—from codebase scanning and test case generation to Playwright E2E execution, Kanban tracking, and failure investigation.",
    thumbnail: projectImages.qaProjects.qaOffice,
    shortTags: ["Next.js", "PERN Stack", "Playwright", "AI Agents", "Kanban QA"],
    tags: [
      "7-step automated QA pipeline",
      "Playwright E2E script generation",
      "Multi-agent Kanban orchestration",
      "Test case & requirement tracking",
      "Execution logs & failure retry",
    ],
    overview:
      "QA-Office is a personal full-stack QA platform built during my internship to automate and organize end-to-end quality assurance workflows. It connects directly to local repositories and drives a 7-step pipeline—codebase scan, requirements mapping, test case generation, Playwright scripting, Kanban task tracking, and automated test runs with failure investigation.",
    purpose:
      "Accelerate repetitive QA test planning, Playwright E2E scripting, and defect investigation by combining structured Kanban task management with specialized QA agents.",
    role: {
      title: "Creator · Full-Stack Dev & QA",
      summary:
        "Conceived, architected, and built QA-Office independently during my internship—designing the 7-step QA pipeline, multi-agent Kanban board, Playwright test runner integration, and reporting dashboard.",
    },
    techStack: {
      frontend: ["Next.js", "React", "TypeScript", "Kanban Board UI"],
      backend: ["Node.js", "Express", "PostgreSQL", "AI Agent Orchestration"],
      qaAndDeployment: [
        "Playwright E2E",
        "Automated Test Reports",
        "Failure Investigation Logs",
      ],
    },
    keyFeatures: [
      "7-step pipeline tracker (Repo → Scan → Requirements → Cases → Scripts → Kanban → Report)",
      "Multi-agent Kanban board (To Do, In Progress, Done, Failed)",
      "Specialized QA agents (Planning, Automation, Execution, Review)",
      "Automated test case generation & requirements mapping",
      "Playwright E2E spec execution with pass/fail metrics",
      "Detailed failure diagnostics & one-click retry workflow",
      "Test runs, external runs, and downloadable QA reports",
    ],
    technicalChallenges: [
      {
        title: "Multi-Agent Pipeline Coordination",
        description:
          "Structured a deterministic 7-stage QA workflow so planning, Playwright script generation, execution, and review agents hand off state reliably.",
      },
      {
        title: "Actionable Playwright Failure Diagnostics",
        description:
          "Surfaced exact Playwright assertion errors (such as locator mismatches), execution logs, and retry controls directly inside failed Kanban cards.",
      },
      {
        title: "Real-Time Board & Run Synchronization",
        description:
          "Kept Kanban task statuses, agent activity, and pass/fail test run metrics synchronized across the workspace.",
      },
    ],
    architecture: [
      "PERN + Next.js full-stack workspace architecture",
      "7-step sequential QA pipeline state machine",
      "Dedicated Planning, Automation, Execution & Review agent modules",
      "Playwright test runner with log capture and retry loop",
    ],
    screenshots: [
      { label: "Kanban Board & 7-Step Pipeline", src: projectImages.qaProjects.qaOffice },
    ],
    whatILearned:
      "Building QA-Office during my internship deepened my understanding of Playwright E2E automation, test lifecycle orchestration, and how purpose-built QA tooling speeds up feedback loops.",
    futureImprovements: [
      "CI/CD webhook triggers for pull request test runs",
      "Cross-browser visual regression diffing",
      "Direct defect syncing with issue trackers",
      "Parallel worker execution for large Playwright suites",
    ],
  },

  "infosoft-internship-dtr": {
    slug: "infosoft-internship-dtr",
    title: "Infosoft Internship DTR — Attendance & Management System",
    shortTitle: "Infosoft Internship DTR",
    featured: true,
    website: "https://interns-infosoft888.msappproxy.net/",
    subtitle: "QA Analyst · Internship Project",
    category: "QA & Internship",
    qaBadge: "Internship QA · Live System",
    verificationSummary: "End-to-End Functional & Regression QA",
    architectureSummary: "Face ID Clock-In + Real-Time DTR Hub",
    description:
      "Automated Daily Time Record (DTR) and internship management platform featuring face recognition clock-in, location verification, daily task logging, and coordinator analytics—verified end-to-end during my QA internship.",
    thumbnail: projectImages.qaProjects.dtr,
    shortTags: ["QA Testing", "Face ID Flows", "Regression QA", "DTR System", "RBAC"],
    tags: [
      "Face recognition clock-in QA",
      "Intern & coordinator role testing",
      "Location & mobile attendance verification",
      "Daily task & DTR accuracy checks",
      "Regression & live production validation",
    ],
    overview:
      "Infosoft Internship DTR is a live internship management and attendance platform built for Infosoft interns and coordinators. It combines face recognition clock-in, location validation, daily task logging, and real-time DTR dashboards with analytics.",
    purpose:
      "Ensure reliable, tamper-resistant daily attendance tracking and accurate rendered-hour reporting for interns and coordinators across desktop and mobile devices.",
    role: {
      title: "QA Analyst (Internship)",
      summary:
        "Executed functional, UI, and regression testing across intern and coordinator workflows—verifying face recognition clock-in/out edge cases, location permissions, daily task logs, and real-time DTR hour calculations.",
    },
    techStack: {
      frontend: ["Web Dashboard", "Mobile-Responsive Views", "Face Recognition UI"],
      backend: ["DTR Attendance API", "Role-Based Auth (Intern / Coordinator)", "Analytics Engine"],
      qaAndDeployment: [
        "Manual & Regression QA",
        "Edge-Case & Boundary Testing",
        "Bug Reporting & Retesting",
        "Live Production Verification",
      ],
    },
    keyFeatures: [
      "Face recognition clock-in and clock-out verification",
      "Location-aware attendance validation",
      "Daily task logging tied to attendance records",
      "Real-time DTR hub & rendered hours dashboard",
      "Separate registration & permissions for Interns and Coordinators",
      "Attendance analytics and reporting overview",
    ],
    technicalChallenges: [
      {
        title: "Biometric & Camera Edge Cases",
        description:
          "Tested face recognition under poor lighting, denied camera permissions, and repeated clock-in attempts to verify graceful error handling.",
      },
      {
        title: "Attendance Timestamp & DTR Accuracy",
        description:
          "Validated clock-in/clock-out calculations, missed punch handling, and timezone consistency so rendered internship hours stayed accurate.",
      },
      {
        title: "Role-Based Access & Onboarding",
        description:
          "Verified strict permission boundaries between Intern and Coordinator accounts across registration, approval, and dashboard routes.",
      },
    ],
    architecture: [
      "Centralized DTR Hub connecting mobile, Face ID, location, and task modules",
      "Role-scoped dashboards for interns and internship coordinators",
      "Real-time attendance and task analytics reporting",
    ],
    screenshots: [
      { label: "DTR Landing & Hub Overview", src: projectImages.qaProjects.dtr },
    ],
    whatILearned:
      "Testing a live attendance platform used daily by interns sharpened my eye for real-world edge cases—device permissions, duplicate submissions, and time-calculation accuracy.",
    futureImprovements: [
      "Automated Playwright regression suite for core DTR flows",
      "Offline clock-in queue testing for unstable mobile networks",
      "Automated API contract checks for attendance endpoints",
    ],
  },

  "flowforge": {
    slug: "flowforge",
    title: "FlowForge — AI Workflow & Task Orchestration Platform",
    shortTitle: "FlowForge",
    subtitle: "Software Architect & QA · Internship Project",
    category: "QA & Internship",
    qaBadge: "Architecture + QA Verified",
    verificationSummary: "Workflow State & Integration QA",
    architectureSummary: "Multi-Stage Task & Agent Orchestration",
    description:
      "Project and workflow orchestration platform managing AI coding agents, GitHub branch/PR automation, and multi-stage Kanban execution—where I served as both Software Architect and QA Analyst during my internship.",
    thumbnail: projectImages.qaProjects.flowForge,
    shortTags: [
      "Software Architecture",
      "QA Engineering",
      "Workflow Engine",
      "GitHub Integration",
      "Kanban",
    ],
    tags: [
      "System architecture & state design",
      "AI coding agent workflow tracking",
      "GitHub branch & PR automation QA",
      "Retry, block & failure recovery flows",
      "End-to-end Kanban & activity testing",
    ],
    overview:
      "FlowForge is a workspace platform for organizing engineering projects, orchestrating automated workflows, and tracking tasks across Pending, In Progress, In Testing, and Completed stages—including AI coding agent runs and GitHub branch/PR integrations.",
    purpose:
      "Give engineering teams structured visibility and control over automated development workflows, human-in-the-loop approvals, and task recovery when automated steps fail.",
    role: {
      title: "Software Architect & QA Analyst",
      summary:
        "Designed the system architecture, workflow state transitions, and module boundaries while also leading QA verification across task lifecycles, failure/retry recovery, GitHub integrations, and team workspace controls.",
    },
    techStack: {
      frontend: ["React", "TypeScript", "Workflow Kanban UI", "Real-Time Activity Feed"],
      backend: ["Workflow Orchestration API", "Task State Machine", "GitHub Integrations"],
      qaAndDeployment: [
        "System Architecture Design",
        "State-Transition QA",
        "Integration & Regression Testing",
        "Defect Triage",
      ],
    },
    keyFeatures: [
      "Multi-stage project board (Pending, In Progress, In Testing, Completed)",
      "Granular task states (Queued, Blocked, Retrying, Reviewing, Failed, Completed)",
      "AI Coding Agent task orchestration & progress tracking",
      "GitHub branch creation and pull request workflow integration",
      "Human-in-the-loop approval prompts for blocked tasks",
      "Live activity stream, task search, and workspace team configuration",
    ],
    technicalChallenges: [
      {
        title: "Designing Clean Task State Transitions",
        description:
          "Architected clear lifecycle rules between Queued, Blocked, Retrying, Reviewing, Failed, and Completed states so tasks never get stuck in inconsistent states.",
      },
      {
        title: "Failure Inspection & Safe Retry Loops",
        description:
          "Verified that failed backend and GitHub tasks surface actionable error context and retry cleanly without creating duplicate branches or corrupted progress counts.",
      },
      {
        title: "Cross-Module Integration Reliability",
        description:
          "Tested interactions between Projects, Tasks, Workflows, and external Integrations to ensure activity counters and progress bars stay accurate.",
      },
    ],
    architecture: [
      "Modular workspace architecture (Dashboard, Projects, Tasks, Workflows, Integrations)",
      "Explicit state-machine lifecycle for automated and human-gated tasks",
      "Event-driven activity logging and retryable task execution",
    ],
    screenshots: [
      { label: "Projects Board & Workflow States", src: projectImages.qaProjects.flowForge },
    ],
    whatILearned:
      "Wearing both the Software Architect and QA hats on FlowForge showed me how designing explicit state machines and clean boundaries up front eliminates entire classes of downstream bugs.",
    futureImprovements: [
      "Visual node-based workflow builder",
      "Automated state-transition test harness",
      "Webhook event replay debugger for failed GitHub integrations",
    ],
  },

  "infotrack-cms": {
    slug: "infotrack-cms",
    title: "InfoTrack CMS — Support & Engineering Ticket System",
    shortTitle: "InfoTrack CMS",
    subtitle: "QA Analyst · Internship Project",
    category: "QA & Internship",
    qaBadge: "Internship QA · Sprint & Security QA",
    verificationSummary: "Security, Regression & Sprint QA",
    architectureSummary: "Sprint Board + Support Case Management",
    description:
      "Internal Case & Ticket Management System (CMS) for engineering and support teams featuring sprint boards, epics/backlog, document vault, and RBAC—where I performed QA testing, security checks, and regression verification.",
    thumbnail: projectImages.qaProjects.cms,
    shortTags: ["QA Testing", "Bug Tracking", "Security QA", "Sprint Board", "RBAC"],
    tags: [
      "Sprint board & ticket lifecycle QA",
      "Auth & password security testing",
      "Role-based access control (RBAC) checks",
      "Filter, search & workflow validation",
      "Structured bug reporting & retesting",
    ],
    overview:
      "InfoTrack is a support and engineering Case & Ticket Management System (CMS) with List, Sprint Board, and Calendar views, epics and backlog management, support cases, a document vault, and role-based team administration.",
    purpose:
      "Centralize engineering tickets, QA verification pipelines, and support cases in one reliable workflow while ensuring strict authentication, role enforcement, and data integrity.",
    role: {
      title: "QA Analyst (Internship)",
      summary:
        "Tested ticket creation, sprint board transitions (To Do → In Progress → Ready for QA → Done), filtering, authentication hardening, password validation, session timeouts, and role permissions—logging reproducible bugs and validating fixes.",
    },
    techStack: {
      frontend: ["React", "Sprint Board / List / Calendar Views", "Advanced Filter Bar"],
      backend: ["REST API", "Role-Based Access Control", "Document Vault & Case Management"],
      qaAndDeployment: [
        "Manual & Exploratory QA",
        "Security & Auth Testing",
        "Regression Verification",
        "Bug Lifecycle Tracking",
      ],
    },
    keyFeatures: [
      "Multi-view workspace (List View, Sprint Board, Calendar View)",
      "Customizable workflow columns (To Do, In Progress, Ready for QA, Done)",
      "Advanced filtering by ID, priority, type, label, and saved filters",
      "Epics, backlog, and sprint planning views",
      "Support cases module & centralized document vault",
      "People & roles administration with security settings",
    ],
    technicalChallenges: [
      {
        title: "Auth & Password Security Edge Cases",
        description:
          "Uncovered and verified fixes for weak password policies, auth token refresh failures, missing rate-limit headers, and session timeout handling.",
      },
      {
        title: "Workflow State & Filter Consistency",
        description:
          "Tested ticket transitions across sprint columns alongside combined Priority, Type, and Label filters to prevent stale counts or misplaced cards.",
      },
      {
        title: "Role & Permission Boundary Testing",
        description:
          "Validated access control across Admin and standard user roles to ensure restricted settings and document vault actions remain properly guarded.",
      },
    ],
    architecture: [
      "Workspace-scoped engineering & support case management modules",
      "Configurable Kanban workflow with Ready-for-QA verification gate",
      "Role-based administration and secure session handling",
    ],
    screenshots: [
      { label: "InfoTrack Sprint Board & QA Tickets", src: projectImages.qaProjects.cms },
    ],
    whatILearned:
      "Testing InfoTrack CMS in a real sprint cadence taught me how to write concise, high-signal bug reports—especially for authentication, security, and UI concurrency defects—and verify fixes systematically.",
    futureImprovements: [
      "Automated API regression checks for auth and rate-limit headers",
      "End-to-end Playwright smoke suite for ticket CRUD and sprint transitions",
      "Automated accessibility and keyboard-shortcut verification",
    ],
  },
};

export const projectList: ProjectDetail[] = [
  projectsData["pharmacy-e-commerce-system"],
  projectsData["qa-office"],
  projectsData["infosoft-internship-dtr"],
  projectsData["flowforge"],
  projectsData["infotrack-cms"],
  projectsData["smart-irrigation-monitoring-system"],
  projectsData["coffee-shop-pos-inventory-system"],
];
