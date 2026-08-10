import {
    FileCode2,
    Braces,
    Atom,
    PaintBucket,
    Server,
    Zap,
    Hash,
    Layers,
    Leaf,
    Flame,
    Database,
    Globe,
    GitBranch,
    Terminal,
    Send,
    Code,
    AppWindow,
    ImageIcon,
    Triangle,
    Rocket,
    Sparkle,
    type LucideIcon,
} from "lucide-react";

export const getTechIcons = (label: string): LucideIcon => {
    const l = label.toLowerCase();

    // Frontend
    if (l.includes("typescript")) return FileCode2;
    if (l.includes("javascript")) return Braces;
    if (l === "react") return Atom;
    if (l.includes("bootstrap")) return PaintBucket;

    // Backend
    if (l.includes("node.js") || l.includes("node")) return Server;
    if (l.includes("express")) return Zap;
    if (l === "c#") return Hash;
    if (l.includes("asp.net")) return Layers;
    if (l.includes("mongodb")) return Leaf;
    if (l.includes("firebase")) return Flame;
    if (l.includes("mysql") || l.includes("redis")) return Database;
    if (l.includes("rest api")) return Globe;

    // Tools
    if (l === "github") return Terminal;
    if (l === "git") return GitBranch;
    if (l.includes("postman")) return Send;
    if (l.includes("vs code")) return Code;
    if (l.includes("vs studio")) return AppWindow;
    if (l.includes("cloudinary")) return ImageIcon;
    if (l.includes("vercel")) return Triangle;
    if (l.includes("render")) return Rocket;

    return Sparkle;
};