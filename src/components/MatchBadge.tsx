"use client";

import { motion } from "framer-motion";

interface MatchBadgeProps {
    percent: number;
    size?: "sm" | "md" | "lg";
}

export default function MatchBadge({ percent, size = "md" }: MatchBadgeProps) {
    const getColor = () => {
        if (percent >= 80) return { bg: "bg-coral-50", text: "text-coral", ring: "ring-coral-200" };
        if (percent >= 50) return { bg: "bg-amber-50", text: "text-amber-600", ring: "ring-amber-200" };
        return { bg: "bg-gray-50", text: "text-gray-500", ring: "ring-gray-200" };
    };

    const getLabel = () => {
        if (percent >= 80) return "신청 가능성 높음 ✨";
        if (percent >= 50) return "조건 일부 충족";
        return "확인 필요";
    };

    const sizes = {
        sm: "text-xs px-2 py-0.5",
        md: "text-sm px-3 py-1.5",
        lg: "text-base px-4 py-2",
    };

    const color = getColor();

    return (
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`inline-flex items-center gap-2 rounded-2xl ring-1 ${color.bg} ${color.ring} ${sizes[size]}`}
        >
            <span className={`font-bold ${color.text}`}>{percent}%</span>
            <span className={`${color.text} opacity-80 font-medium`}>
                {getLabel()}
            </span>
        </motion.div>
    );
}
