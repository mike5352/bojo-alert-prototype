"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Calendar,
    Users,
    Banknote,
    ExternalLink,
    Copy,
    Check,
    FileText,
    Sparkles,
} from "lucide-react";
import { Grant } from "@/types";
import {
    calculateMatchPercent,
    getStoredProfile,
    getRequiredDocuments,
    generateDraft,
    formatDDay,
    calculateDDay,
} from "@/lib/matching";
import MatchBadge from "@/components/MatchBadge";
import DocumentChecklist from "@/components/DocumentChecklist";
import AdModal from "@/components/AdModal";
import grantsData from "@/data/grants.json";

export default function GrantDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [profile, setProfile] = useState<ReturnType<
        typeof getStoredProfile
    > | null>(null);
    const [adModal, setAdModal] = useState(false);
    const [showDraft, setShowDraft] = useState(false);
    const [copied, setCopied] = useState(false);

    const grantId = params.id as string;
    const grants: Grant[] = grantsData.grants as Grant[];
    const grant = grants.find((g) => g.id === grantId);

    useEffect(() => {
        setProfile(getStoredProfile());
    }, []);

    const matchPercent = useMemo(() => {
        if (!profile || !grant) return 0;
        return calculateMatchPercent(profile, grant);
    }, [profile, grant]);

    const documents = useMemo(() => {
        if (!grant) return [];
        return getRequiredDocuments(profile, grant);
    }, [profile, grant]);

    const draft = useMemo(() => {
        if (!profile || !grant) return "";
        return generateDraft(profile, grant);
    }, [profile, grant]);

    const handleCopyDraft = async () => {
        try {
            await navigator.clipboard.writeText(draft);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // fallback
        }
    };

    if (!grant) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-gray-500 mb-4">해당 혜택을 찾을 수 없어요 😢</p>
                    <button
                        onClick={() => router.push("/")}
                        className="text-coral font-medium"
                    >
                        홈으로 돌아가기
                    </button>
                </div>
            </div>
        );
    }

    const dday = calculateDDay(grant.endDate);
    const isUrgent = dday <= 7 && dday >= 0;

    return (
        <div className="min-h-screen bg-gray-50/50">
            {/* Header */}
            <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
                <div className="flex items-center px-4 py-3">
                    <button
                        onClick={() => router.back()}
                        className="p-2 -ml-2 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-gray-700" />
                    </button>
                    <span className="flex-1 text-center text-sm font-medium text-gray-700 truncate px-4">
                        {grant.title}
                    </span>
                    <div className="w-9" />
                </div>
            </div>

            {/* Hero */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white px-5 pt-6 pb-5"
            >
                {/* Category & D-Day */}
                <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 rounded-lg bg-coral-50 text-coral text-xs font-bold">
                        {grant.category}
                    </span>
                    <span
                        className={`text-xs font-bold ${isUrgent ? "text-coral" : "text-gray-400"
                            }`}
                    >
                        {formatDDay(grant.endDate)}
                    </span>
                </div>

                {/* Title */}
                <h1 className="text-xl font-bold text-gray-900 mb-2 leading-snug">
                    {grant.title}
                </h1>
                <p className="text-sm text-coral font-medium mb-4">
                    {grant.shortDescription}
                </p>

                {/* Match Badge */}
                {profile && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <MatchBadge percent={matchPercent} size="md" />
                    </motion.div>
                )}

                {/* Profile CTA */}
                {!profile && (
                    <button
                        onClick={() => router.push("/onboarding")}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-coral-50 text-coral text-sm font-medium hover:bg-coral-100 transition-colors"
                    >
                        <Sparkles className="w-4 h-4" />
                        프로필 입력하고 매칭률 확인하기
                    </button>
                )}
            </motion.div>

            {/* Info Cards */}
            <div className="bg-white mt-2 px-5 py-5">
                <div className="grid grid-cols-1 gap-3">
                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-gray-50">
                        <Banknote className="w-5 h-5 text-coral flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="text-xs text-gray-400 mb-0.5">지원 금액</p>
                            <p className="text-sm font-bold text-gray-900">{grant.amount}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-gray-50">
                        <Users className="w-5 h-5 text-coral flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="text-xs text-gray-400 mb-0.5">지원 대상</p>
                            <p className="text-sm font-bold text-gray-900">{grant.target}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-gray-50">
                        <Calendar className="w-5 h-5 text-coral flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="text-xs text-gray-400 mb-0.5">신청 마감</p>
                            <p className="text-sm font-bold text-gray-900">
                                {new Date(grant.endDate).toLocaleDateString("ko-KR", {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                })}
                                <span
                                    className={`ml-2 text-xs ${isUrgent ? "text-coral" : "text-gray-400"
                                        }`}
                                >
                                    ({formatDDay(grant.endDate)})
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Description */}
            <div className="bg-white mt-2 px-5 py-5">
                <h2 className="text-sm font-bold text-gray-900 mb-3">상세 내용</h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                    {grant.description}
                </p>
            </div>

            {/* Document Checklist */}
            <div className="bg-white mt-2 px-5 py-5">
                <DocumentChecklist documents={documents} />
            </div>

            {/* Application Draft */}
            {profile && (
                <div className="bg-white mt-2 px-5 py-5">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-coral" />
                            신청 사유서 초안
                        </h3>
                        <button
                            onClick={() => setShowDraft(!showDraft)}
                            className="text-xs text-coral font-medium"
                        >
                            {showDraft ? "접기" : "펼치기"}
                        </button>
                    </div>

                    {showDraft && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                        >
                            <div className="relative bg-gray-50 rounded-2xl p-4 mb-3">
                                <pre className="text-xs text-gray-700 whitespace-pre-wrap leading-relaxed font-sans">
                                    {draft}
                                </pre>
                                <button
                                    onClick={handleCopyDraft}
                                    className="absolute top-3 right-3 p-1.5 rounded-lg bg-white shadow-sm hover:shadow transition-shadow"
                                >
                                    {copied ? (
                                        <Check className="w-3.5 h-3.5 text-green-500" />
                                    ) : (
                                        <Copy className="w-3.5 h-3.5 text-gray-400" />
                                    )}
                                </button>
                            </div>
                            <p className="text-xs text-gray-400">
                                💡 이 초안은 프로필 정보를 기반으로 생성되었어요. 직접 수정해서 사용하세요!
                            </p>
                        </motion.div>
                    )}
                </div>
            )}

            {/* CTA Button */}
            <div className="sticky bottom-0 bg-white border-t border-gray-100 px-5 py-4">
                <button
                    onClick={() => setAdModal(true)}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-coral text-white font-bold text-sm shadow-[0_4px_20px_rgba(255,138,138,0.35)] hover:bg-coral-dark transition-colors"
                >
                    <ExternalLink className="w-4 h-4" />
                    신청하러 가기
                </button>
            </div>

            {/* Footer spacing */}
            <div className="h-20" />

            {/* Ad Modal */}
            <AdModal
                isOpen={adModal}
                originalUrl={grant.originalUrl}
                grantTitle={grant.title}
                onClose={() => setAdModal(false)}
            />
        </div>
    );
}
