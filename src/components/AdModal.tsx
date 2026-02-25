"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Volume2 } from "lucide-react";

interface AdModalProps {
    isOpen: boolean;
    originalUrl: string;
    grantTitle: string;
    onClose: () => void;
}

export default function AdModal({
    isOpen,
    originalUrl,
    grantTitle,
    onClose,
}: AdModalProps) {
    const [countdown, setCountdown] = useState(10);
    const [isCompleted, setIsCompleted] = useState(false);

    const handleComplete = useCallback(() => {
        setIsCompleted(true);
        window.open(originalUrl, "_blank", "noopener,noreferrer");
        onClose();
    }, [originalUrl, onClose]);

    useEffect(() => {
        if (!isOpen) {
            setCountdown(10);
            setIsCompleted(false);
            return;
        }

        if (countdown <= 0) {
            handleComplete();
            return;
        }

        const timer = setInterval(() => {
            setCountdown((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [isOpen, countdown, handleComplete]);

    const progressPercent = ((10 - countdown) / 10) * 100;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center"
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

                    {/* Modal */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="relative w-[340px] bg-white rounded-3xl overflow-hidden shadow-2xl mx-4"
                    >
                        {/* Ad Area */}
                        <div className="relative bg-gradient-to-br from-coral-50 via-white to-coral-100 p-6">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-xs text-gray-400 font-medium">
                                    광고
                                </span>
                                {countdown > 0 ? (
                                    <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
                                        {countdown}초 후 이동
                                    </span>
                                ) : (
                                    <button
                                        onClick={onClose}
                                        className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                                    >
                                        <X className="w-4 h-4 text-gray-400" />
                                    </button>
                                )}
                            </div>

                            {/* Mock Ad Content */}
                            <div className="text-center py-8">
                                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-coral to-coral-dark flex items-center justify-center">
                                    <Volume2 className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-800 mb-1">
                                    잠깐! 알고 계셨나요?
                                </h3>
                                <p className="text-sm text-gray-500 leading-relaxed">
                                    이 서비스는 광고 수익으로<br />
                                    무료로 운영되고 있어요 🙏
                                </p>
                            </div>
                        </div>

                        {/* Progress Section */}
                        <div className="px-6 pb-6 pt-4">
                            {/* Progress Bar */}
                            <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden mb-3">
                                <motion.div
                                    className="absolute left-0 top-0 h-full bg-gradient-to-r from-coral to-coral-dark rounded-full"
                                    initial={{ width: "0%" }}
                                    animate={{ width: `${progressPercent}%` }}
                                    transition={{ duration: 0.5, ease: "easeOut" }}
                                />
                            </div>

                            <p className="text-center text-xs text-gray-400">
                                <span className="font-medium text-gray-600">{grantTitle}</span>
                                {" "}상세 페이지로 이동합니다
                            </p>

                            {isCompleted && (
                                <p className="text-center text-xs text-coral mt-2 font-medium">
                                    ✨ 새 탭에서 페이지가 열렸어요!
                                </p>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
