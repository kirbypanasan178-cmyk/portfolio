import { projectImages } from "../data/projectImages"; // BUG: verify this import path — I don't know the actual location of your projectImages file relative to this one, adjust as needed

export type ProjectColor = "blue" | "green" | "coral";

export type ProjectDetail = {
    slug: string;
    title: string;
    website?: string,
    subtitle?: string;
    description?: string;
    color: ProjectColor;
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
        deployment: string[];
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
        title: "Pharmacy e-commerce system (Commission-Based Contract)",
        website: "https://pharmacy-system-nine.vercel.app",
        subtitle: "MERN · TypeScript",
        color: "blue",
        tags: [
            "JWT authentication and authorization",
            "RESTful API development",
            "Redis caching and session management",
            "Payment gateway integration (PayPal, PayMongo)",
            "Unit and API testing (Jest, Postman)",
            "Cloud media storage (Cloudinary)",
        ],
        overview:
            "PharmaLink is a full-stack B2B pharmacy ordering platform built for pharmacy owners to purchase medicines from wholesalers. The system streamlines product ordering, account verification, inventory browsing, secure payments, and order management through a modern web application.",
        purpose:
            "The goal of this project was to create a scalable business platform that digitizes medicine ordering between suppliers and pharmacies. It also allowed me to practice building production-style authentication, payment integration, and backend architecture using modern web technologies.",
        role: {
            title: "Full Stack Developer",
            summary:
                "I designed the UI, developed the backend APIs, implemented authentication, integrated payments, designed the database, deployed the application, and tested the complete workflow.",
        },
        techStack: {
            frontend: ["React", "TypeScript", "Redux Toolkit", "RTK Query", "CSS Modules"],
            backend: ["Node.js", "Express", "REST API", "JWT Authentication", "Redis", "MongoDB"],
            deployment: ["Vercel", "Render", "Cloudinary"],
        },
        keyFeatures: [
            "Email verification",
            "Secure JWT authentication",
            "Refresh token authentication",
            "Role-based authorization",
            "Business permit verification",
            "Product inventory management",
            "Shopping cart",
            "Checkout system",
            "Order tracking",
            "PayPal payment integration",
            "GCash payment integration",
            "Admin dashboard",
            "Sales analytics",
            "Responsive design",
        ],
        technicalChallenges: [
            {
                title: "Authentication",
                description:
                    "Implemented secure JWT authentication with refresh tokens stored in HttpOnly cookies to improve security.",
            },
            {
                title: "Redis",
                description:
                    "Used Redis for caching analytics and implementing idempotency to prevent duplicate order submissions.",
            },
            {
                title: "Payments",
                description:
                    "Integrated PayPal and GCash (PayMongo) APIs while handling payment verification and asynchronous webhooks.",
            },
            {
                title: "Deployment",
                description:
                    "Configured environment variables, CORS, cookies, HTTPS, and production deployment across Render and Vercel.",
            },
        ],
        architecture: [
            "RESTful API architecture",
            "Layered architecture",
            "Service-based backend",
            "Modular React components",
            "Redux state management",
        ],
        screenshots: [
            { label: "Login", src: projectImages.ecommerce.login },
            { label: "Product page", src: projectImages.ecommerce.product },
            { label: "Checkout", src: projectImages.ecommerce.checkout },
            { label: "Order history", src: projectImages.ecommerce.orderHistory },
            { label: "Dashboard", src: projectImages.ecommerce.dashboard },
            { label: "Order management", src: projectImages.ecommerce.orderManagement },
            { label: "Product management", src: projectImages.ecommerce.productManagement },
        ],
        whatILearned:
            "Through this project I learned how to build a production-style full-stack application, implement secure authentication, manage complex frontend state using Redux Toolkit, integrate third-party payment APIs, optimize backend performance with Redis, and deploy a modern web application to cloud platforms.",
        futureImprovements: [
            "Real-time notifications",
            "Invoice generation",
            "SMS notifications",
            "Multi-warehouse inventory",
            "AI-powered demand forecasting",
            "Mobile application",
        ],
    },

    "smart-irrigation-monitoring-system": {
        slug: "smart-irrigation-monitoring-system",
        title: "Smart irrigation and monitoring system",
        subtitle: "Thesis project",
        description: "Android real-time monitoring for potato, radish, and cabbage farming.",
        color: "green",
        tags: [
            "IoT system development",
            "Real-time data monitoring",
            "Android mobile app development",
            "Sensor data integration",
            "Automated irrigation",
            "Hardware-software integration",
        ],
        overview:
            "A thesis project combining IoT hardware with an Android mobile app to monitor and automate irrigation for potato, radish, and cabbage crops. Soil moisture, temperature, and humidity sensors feed live readings to a microcontroller, which triggers irrigation automatically and pushes real-time data to the farmer's phone.",
        purpose:
            "Manual irrigation scheduling on small farms often leads to over- or under-watering, hurting crop yield. This project aimed to reduce that guesswork by giving farmers real-time visibility into field conditions and automating irrigation based on live sensor thresholds, without requiring constant manual monitoring.",
        role: {
            title: "Full Stack / IoT Developer",
            summary:
                "I built the Android monitoring app, developed the firmware for sensor data collection and irrigation control, set up the real-time data pipeline between hardware and mobile, and tested the system across multiple crop cycles.",
        },
        techStack: {
            frontend: [".NET MAUI", "XML layouts", "Real-time charts"],
            backend: ["Arduino/ESP32 firmware", "Firebase Realtime Database", "REST/MQTT communication"],
            deployment: ["Firebase Hosting", "On-device deployment (field hardware)"],
        },
        keyFeatures: [
            "Real-time soil moisture, temperature, and humidity monitoring",
            "Automated irrigation triggering based on sensor thresholds",
            "Manual override for irrigation control",
            "Historical sensor data logging",
            "Per-crop monitoring (potato, radish, cabbage)",
            "Mobile push alerts for abnormal readings",
            "Live dashboard with real-time charts",
        ],
        technicalChallenges: [
            {
                title: "Sensor accuracy",
                description:
                    "Calibrated soil moisture sensors across different soil types to reduce false irrigation triggers.",
            },
            {
                title: "Real-time sync",
                description:
                    "Built a reliable pipeline from microcontroller to mobile app so sensor readings updated with minimal lag, even on unstable field internet connections.",
            },
            {
                title: "Power management",
                description:
                    "Optimized firmware and hardware duty cycles to keep field-deployed sensor nodes running on limited power sources.",
            },
            {
                title: "Automation logic",
                description:
                    "Designed threshold-based irrigation rules per crop type, balancing over-watering risk against drought stress.",
            },
        ],
        architecture: [
            "IoT sensor nodes reporting to a central microcontroller",
            "Realtime database sync between hardware and mobile app",
            "Event-driven irrigation triggers",
            "Modular Android app architecture",
        ],
        screenshots: [
            { label: "Home", src: projectImages.monitoring.home },
            { label: "Home (alternate view)", src: projectImages.monitoring.home3 },
            { label: "Water usage", src: projectImages.monitoring.waterUsage },
            { label: "Water usage (detail)", src: projectImages.monitoring.waterUsage2 },
            { label: "Cabbage history", src: projectImages.monitoring.cabbageHistory },
        ],
        whatILearned:
            "This project taught me how to bridge hardware and software, from firmware and sensor calibration to building a real-time mobile app on top of it. I also learned to design for unreliable field conditions, including intermittent connectivity and power constraints.",
        futureImprovements: [
            "Solar-powered sensor nodes",
            "Weather API integration for predictive irrigation",
            "Multi-field support",
            "Historical yield correlation analytics",
            "SMS alerts for areas without mobile data",
        ],
    },

    "coffee-shop-pos-inventory-system": {
        slug: "coffee-shop-pos-inventory-system",
        title: "Coffee shop POS and inventory management system",
        color: "coral",
        tags: [
            "Point-of-sale system development",
            "Inventory management system development",
            "MySQL database design and management",
            "Receipt generation and printing",
        ],
        overview:
            "A desktop point-of-sale and inventory management system built for a small coffee shop. It handles order taking, receipt generation, stock tracking, and sales reporting in a single application, replacing manual logbooks with a structured database-driven workflow.",
        purpose:
            "The goal was to give a small coffee shop a reliable, easy-to-use system for processing orders and tracking inventory in real time, reducing stock discrepancies and manual errors from paper-based tracking.",
        role: {
            title: "Full Stack Developer",
            summary:
                "I designed the database schema, built the POS interface for order entry and checkout, implemented inventory tracking with automatic stock deduction, and built sales reporting.",
        },
        techStack: {
            frontend: ["Windows Forms"],
            backend: ["C# (.NET)"],
            deployment: ["Local desktop deployment", "MySQL"],
        },
        keyFeatures: [
            "Order entry and checkout",
            "Receipt generation and printing",
            "Real-time inventory tracking",
            "Automatic stock deduction on sale",
            "Low-stock alerts",
            "Sales reporting (daily/weekly/monthly)",
            "Product and category management",
            "User/staff login accounts",
        ],
        technicalChallenges: [
            {
                title: "Inventory sync",
                description:
                    "Ensured stock quantities updated atomically with each sale to prevent overselling or mismatched inventory counts.",
            },
            {
                title: "Database design",
                description:
                    "Designed a normalized MySQL schema linking products, categories, transactions, and stock movements for accurate reporting.",
            },
            {
                title: "Reporting",
                description:
                    "Built aggregation queries for daily, weekly, and monthly sales summaries directly from transaction records.",
            },
        ],
        architecture: [
            "Layered desktop application (UI, business logic, data access)",
            "MySQL relational database",
            "JDBC for database connectivity",
        ],
        screenshots: [
            { label: "Menu", src: projectImages.coffeeShop.menu },
            { label: "Inventory", src: projectImages.coffeeShop.inventory },
            { label: "Sales history", src: projectImages.coffeeShop.history },
        ],
        whatILearned:
            "This project strengthened my understanding of relational database design and transactional integrity, particularly keeping inventory counts consistent with sales in a single-machine desktop environment.",
        futureImprovements: [
            "Cloud sync for multi-branch support",
            "Barcode scanner integration",
            "Customer loyalty program",
            "Migration to a web-based POS",
        ],
    },
};