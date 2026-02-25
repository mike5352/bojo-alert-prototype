"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import GrantCard from "@/components/GrantCard";
import CategoryChip from "@/components/CategoryChip";
import AdModal from "@/components/AdModal";
import { Grant, GrantCategory, CATEGORY_CHIPS } from "@/types";
import {
    calculateMatchPercent,
    getStoredProfile,
    formatDDay,
} from "@/lib/matching";
import grantsData from "@/data/grants.json";

export default function HomePage() {
    const router = useRouter();
    const [activeCategory, setActiveCategory] = useState<
        GrantCategory | "전체"
    >("전체");
    const [profile, setProfile] = useState<ReturnType<
        typeof getStoredProfile
    > | null>(null);
    const [adModal, setAdModal] = useState<{
        isOpen: boolean;
        grant: Grant | null;
    }>({ isOpen: false, grant: null });
    const [visibleCount, setVisibleCount] = useState(5);

    useEffect(() => {
        setProfile(getStoredProfile());
    }, []);

    const grants: Grant[] = grantsData.grants as Grant[];

    // 카테고리 필터링
    const filteredGrants = useMemo(() => {
        if (activeCategory === "전체") return grants;
        return grants.filter((g) => g.category === activeCategory);
    }, [grants, activeCategory]);

    // 매칭률 기준 정렬 (높은 순)
    const sortedGrants = useMemo(() => {
        return [...filteredGrants].sort((a, b) => {
            const matchA = calculateMatchPercent(profile, a);
            const matchB = calculateMatchPercent(profile, b);
            return matchB - matchA;
        });
    }, [filteredGrants, profile]);

    // 추천 혜택 (상위 매칭 or D-day 임박)
    const featuredGrants = useMemo(() => {
        return [...grants]
            .sort((a, b) => {
                if (profile) {
                    const matchA = calculateMatchPercent(profile, a);
                    const matchB = calculateMatchPercent(profile, b);
                    return matchB - matchA;
                }
                return (
                    new Date(a.endDate).getTime() - new Date(b.endDate).getTime()
                );
            })
            .slice(0, 4);
    }, [grants, profile]);

    const handleGrantClick = (grant: Grant) => {
        setAdModal({ isOpen: true, grant });
    };

    const handleCardNavigate = (grant: Grant) => {
        router.push(`/grants/${grant.id}`);
    };

    // 무한 스크롤 시뮬레이션
    const handleLoadMore = () => {
        setVisibleCount((prev) => Math.min(prev + 5, sortedGrants.length));
    };

    const hasProfile = profile !== null;
    const totalAvailable = grants.length;

    return (
        <div className="min-h-screen bg-gray-50/50">
            <Header />

            {/* Hero Section */}
            <div className="bg-white px-5 pt-6 pb-5">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="text-sm text-gray-500 mb-1">
                        {new Date().toLocaleDateString("ko-KR", {
                            month: "long",
                            day: "numeric",
                            weekday: "long",
                        })}
                    </p>
                    <h1 className="text-2xl font-bold text-gray-900 leading-tight">
                        오늘 챙길 수 있는 혜택
                        <br />
                        <span className="text-coral">{totalAvailable}건</span>이 있어요!
                    </h1>
                </motion.div>

                {/* 프로필 미설정 배너 */}
                {!hasProfile && (
                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        onClick={() => router.push("/onboarding")}
                        className="mt-4 w-full flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-r from-coral-50 to-coral-100 border border-coral-200/50"
                    >
                        <div className="w-10 h-10 rounded-xl bg-white/80 flex items-center justify-center shadow-sm">
                            <Sparkles className="w-5 h-5 text-coral" />
                        </div>
                        <div className="flex-1 text-left">
                            <p className="text-sm font-bold text-gray-800">
                                내 맞춤 혜택 찾기
                            </p>
                            <p className="text-xs text-gray-500">
                                1분이면 나에게 딱 맞는 혜택을 찾아드려요
                            </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-coral" />
                    </motion.button>
                )}
            </div>

            {/* 추천 혜택 캐러셀 */}
            <div className="bg-white mt-2 py-5">
                <div className="px-5 mb-3 flex items-center justify-between">
                    <h2 className="text-base font-bold text-gray-900">
                        {hasProfile ? "🎯 나에게 딱 맞는 혜택" : "✨ 추천 혜택"}
                    </h2>
                    <span className="text-xs text-gray-400">
                        {hasProfile ? "매칭률 순" : "마감 임박 순"}
                    </span>
                </div>
                <div className="flex gap-3 px-5 overflow-x-auto scrollbar-hide pb-2">
                    {featuredGrants.map((grant, i) => (
                        <GrantCard
                            key={grant.id}
                            grant={grant}
                            matchPercent={
                                profile ? calculateMatchPercent(profile, grant) : undefined
                            }
                            index={i}
                            variant="featured"
                            onClick={() => handleCardNavigate(grant)}
                        />
                    ))}
                </div>
            </div>

            {/* 카테고리 필터 */}
            <div className="bg-white mt-2 px-5 py-4">
                <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
                    {CATEGORY_CHIPS.map((chip) => (
                        <CategoryChip
                            key={chip.value}
                            label={chip.label}
                            value={chip.value}
                            isActive={activeCategory === chip.value}
                            onClick={setActiveCategory}
                        />
                    ))}
                </div>
            </div>

            {/* 전체 혜택 리스트 */}
            <div className="bg-white mt-2 px-5 py-5">
                <h2 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Search className="w-4 h-4 text-gray-400" />
                    {activeCategory === "전체"
                        ? "전체 혜택"
                        : `${activeCategory} 혜택`}
                    <span className="text-sm font-normal text-gray-400">
                        {sortedGrants.length}건
                    </span>
                </h2>

                <div className="space-y-3">
                    {sortedGrants.slice(0, visibleCount).map((grant, i) => (
                        <GrantCard
                            key={grant.id}
                            grant={grant}
                            matchPercent={
                                profile ? calculateMatchPercent(profile, grant) : undefined
                            }
                            index={i}
                            onClick={() => handleCardNavigate(grant)}
                        />
                    ))}
                </div>

                {/* 더보기 버튼 */}
                {visibleCount < sortedGrants.length && (
                    <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={handleLoadMore}
                        className="w-full mt-4 py-3 rounded-2xl bg-gray-50 text-sm font-medium text-gray-500 hover:bg-gray-100 transition-colors"
                    >
                        더보기 ({sortedGrants.length - visibleCount}건 남음)
                    </motion.button>
                )}

                {sortedGrants.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-400 text-sm">
                            해당 카테고리에 혜택이 없어요 😢
                        </p>
                    </div>
                )}
            </div>

            {/* Footer spacing */}
            <div className="h-8" />

            {/* Ad Modal */}
            <AdModal
                isOpen={adModal.isOpen}
                originalUrl={adModal.grant?.originalUrl || ""}
                grantTitle={adModal.grant?.title || ""}
                onClose={() => setAdModal({ isOpen: false, grant: null })}
            />
        </div>
    );
}
