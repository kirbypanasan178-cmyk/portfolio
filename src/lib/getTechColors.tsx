export const getTechColors = (label: string): string => {
    const l = label.toLowerCase();

    if (l.includes("typescript")) return "#3178C6";
    if (l.includes("javascript")) return "#F7DF1E";
    if (l === "react") return "#61DAFB";
    if (l.includes("bootstrap")) return "#7952B3";
    if (l.includes("node")) return "#5FA04E";
    if (l.includes("express")) return "#000000";
    if (l === "c#") return "#9B4F96";
    if (l.includes("asp.net")) return "#512BD4";
    if (l.includes("mongodb")) return "#47A248";
    if (l.includes("firebase")) return "#FFCA28";
    if (l.includes("mysql")) return "#4479A1";
    if (l.includes("redis")) return "#DC382D";
    if (l === "git") return "#F05032";
    if (l === "github") return "#181717";
    if (l.includes("postman")) return "#FF6C37";
    if (l.includes("vercel")) return "#000000";
    if (l.includes("render")) return "#46E3B7";

    return "#9CA3AF";
};