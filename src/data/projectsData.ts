import { projectImages } from "./projectImages";

export type ProjectCategory = "Full-Stack Web" | "IoT & Mobile" | "Desktop POS";

export type ProjectDetail = {
  slug: string;
  title: string;
  shortTitle: string;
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
    website: "https://pharmacy-system-nine.vercel.app",
    repoUrl: "https://github.com/kirbypanasan178-cmyk",
    subtitle: "MERN · TypeScript · Commission Contract",
    category: "Full-Stack Web",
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
      title: "Full-Stack Dev & QA Engineer",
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
    category: "IoT & Mobile",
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
      title: "Full-Stack / IoT & QA Engineer",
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
    subtitle: "C# · WinForms · Client Project",
    category: "Desktop POS",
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
};

export const projectList: ProjectDetail[] = [
  projectsData["pharmacy-e-commerce-system"],
  projectsData["smart-irrigation-monitoring-system"],
  projectsData["coffee-shop-pos-inventory-system"],
];
