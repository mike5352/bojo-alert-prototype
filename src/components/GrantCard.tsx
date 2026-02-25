"use client";

import { motion } from "framer-motion";
import { Clock, ChevronRight } from "lucide-react";
import { Grant } from "@/types";
import { formatDDay, calculateDDay } from "@/lib/matching";

interface GrantCardProps {
    grant: Grant;
    matchPercent?: number;
    index?: number;
    variant?: "default" | "compact" | "featured";
    onClick?: () => void;
}

const categoryColors: Record<string, string> = {
    주거: "bg-blue-50 text-blue-600",
    일자리: "bg-emerald-50 text-emerald-600",
    육아: "bg-pink-50 text-pink-600",
    창업: "bg-violet-50 text-violet-600",
    자기계발: "bg-amber-50 text-amber-600",
    건강: "bg-teal-50 text-teal-600",
    교육: "bg-indigo-50 text-indigo-600",
};

const categoryEmojis: Record<string, string> = {
    주거: "🏠",
    일자리: "💼",
    육아: "👶",
    창업: "🚀",
    자기계발: "📚",
    건강: "🌸",
    교육: "💻",
};

export default function GrantCard({
    grant,
    matchPercent,
    index = 0,
    variant = "default",
    onClick,
}: GrantCardProps) {
    const dday = calculateDDay(grant.endDate);
    const isUrgent = dday <= 7 && dday >= 0;

    if (variant === "featured") {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClick}
                className="flex-shrink-0 w-[280px] bg-white rounded-2xl border border-gray-100 p-5 cursor-pointer
                   shadow-[0_2px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_24px_rgba(0,0,0,0.08)] transition-shadow"
            >
                <div className="flex items-start justify-between mb-3">
                    <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium ${categoryColors[grant.category] || "bg-gray-50 text-gray-600"
                            }`}
                    >
                        {categoryEmojis[grant.category]} {grant.category}
                    </span>
                    <span
                        className={`text-xs font-bold ${isUrgent ? "text-coral" : "text-gray-400"
                            }`}
                    >
                        {formatDDay(grant.endDate)}
                    </span>
                </div>

                <h3 className="text-base font-bold text-gray-900 mb-1.5 leading-snug">
                    {grant.title}
                </h3>
                <p className="text-sm text-gray-500 mb-3 leading-relaxed line-clamp-2">
                    {grant.shortDescription}
                </p>

                <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-coral">{grant.amount}</span>
                    {matchPercent !== undefined && matchPercent > 0 && (
                        <span
                            className={`text-xs font-bold px-2 py-0.5 rounded-full ${matchPercent >= 80
                                    ? "bg-coral-50 text-coral"
                                    : matchPercent >= 50
                                        ? "bg-amber-50 text-amber-600"
                                        : "bg-gray-50 text-gray-500"
                                }`}
                        >
                            {matchPercent}% 매칭
                        </span>
                    )}
                </div>
            </motion.div>
        );
    }

    // Default list variant
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className="bg-white rounded-2xl border border-gray-100 p-4 cursor-pointer
                 hover:border-coral-100 hover:shadow-[0_2px_12px_rgba(255,138,138,0.08)] transition-all"
        >
            <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-lg">
                    {categoryEmojis[grant.category] || "📋"}
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <span
                            className={`inline-flex px-2 py-0.5 rounded-md text-[11px] font-medium ${categoryColors[grant.category] || "bg-gray-50 text-gray-600"
                                }`}
                        >
                            {grant.category}
                        </span>
                        <span
                            className={`text-[11px] font-bold flex items-center gap-0.5 ${isUrgent ? "text-coral" : "text-gray-400"
                                }`}
                        >
                            <Clock className="w-3 h-3" />
                            {formatDDay(grant.endDate)}
                        </span>
                    </div>

                    <h3 className="text-sm font-bold text-gray-900 mb-0.5 truncate">
                        {grant.title}
                    </h3>
                    <p className="text-xs text-gray-500 truncate">
                        {grant.shortDescription}
                    </p>

                    <div className="flex items-center justify-between mt-2">
                        <span className="text-sm font-bold text-coral">{grant.amount}</span>
                        <div className="flex items-center gap-1.5">
                            {matchPercent !== undefined && matchPercent > 0 && (
                                <span
                                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${matchPercent >= 80
                                            ? "bg-coral-50 text-coral"
                                            : matchPercent >= 50
                                                ? "bg-amber-50 text-amber-600"
                                                : "bg-gray-50 text-gray-500"
                                        }`}
                                >
                                    {matchPercent}%
                                </span>
                            )}
                            <ChevronRight className="w-4 h-4 text-gray-300" />
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
