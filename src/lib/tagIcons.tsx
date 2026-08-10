import {
    ShieldCheck,
    Code2,
    Database,
    CreditCard,
    FlaskConical,
    Cloud,
    Cpu,
    Activity,
    Smartphone,
    RadioTower,
    Droplet,
    Link2,
    Store,
    Box,
    Sparkle,
    type LucideIcon,
} from "lucide-react";

export const getTagIcon = (label: string): LucideIcon => {
    const l = label.toLowerCase();

    // Pharmacy e-commerce
    if (l.includes("auth")) return ShieldCheck;
    if (l.includes("api")) return Code2;
    if (l.includes("payment") || l.includes("gateway")) return CreditCard;
    if (l.includes("test")) return FlaskConical;
    if (l.includes("cloud") || l.includes("media storage")) return Cloud;

    // IoT irrigation system
    if (l.includes("iot")) return Cpu;
    if (l.includes("real-time") || l.includes("real time")) return Activity;
    if (l.includes("android") || l.includes("mobile app")) return Smartphone;
    if (l.includes("sensor")) return RadioTower;
    if (l.includes("irrigation")) return Droplet;
    if (l.includes("hardware") || l.includes("integration")) return Link2;

    // Coffee shop POS
    if (l.includes("point-of-sale") || l.includes("pos")) return Store;
    if (l.includes("inventory")) return Box;
    if (l.includes("mysql") || l.includes("database") || l.includes("cach") || l.includes("redis") || l.includes("session")) return Database;

    return Sparkle;
};