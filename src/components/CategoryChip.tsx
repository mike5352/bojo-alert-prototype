"use client";

import { motion } from "framer-motion";
import { GrantCategory } from "@/types";

interface CategoryChipProps {
    label: string;
    value: GrantCategory | "전체";
    isActive: boolean;
    onClick: (value: GrantCategory | "전체") => void;
}

export default function CategoryChip({
    label,
    value,
    isActive,
    onClick,
}: CategoryChipProps) {
    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onClick(value)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${isActive
                    ? "bg-coral text-white shadow-[0_2px_8px_rgba(255,138,138,0.3)]"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                }`}
        >
            {label}
        </motion.button>
    );
}
