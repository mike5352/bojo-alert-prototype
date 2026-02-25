"use client";

import { Bell, User } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Header() {
    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100"
        >
            <div className="flex items-center justify-between px-5 py-4">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-coral to-coral-dark flex items-center justify-center">
                        <span className="text-white text-sm font-bold">혜</span>
                    </div>
                    <span className="text-lg font-bold text-gray-900">내혜택</span>
                </Link>

                <div className="flex items-center gap-3">
                    <button className="relative p-2 rounded-xl hover:bg-gray-50 transition-colors">
                        <Bell className="w-5 h-5 text-gray-600" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-coral rounded-full" />
                    </button>
                    <Link
                        href="/onboarding"
                        className="p-2 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                        <User className="w-5 h-5 text-gray-600" />
                    </Link>
                </div>
            </div>
        </motion.header>
    );
}
