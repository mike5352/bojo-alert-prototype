"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Sparkles } from "lucide-react";
import { UserProfile, ONBOARDING_STEPS } from "@/types";
import { saveProfile } from "@/lib/matching";
import { useRouter } from "next/navigation";

const defaultProfile: UserProfile = {
    birthYear: 1997,
    region: "서울",
    maritalStatus: "미혼",
    hasChildren: false,
    childrenCount: 0,
    employmentStatus: "취업",
    monthlyIncome: 200,
    housingType: "월세",
    monthlyRent: 50,
    difficulties: "",
    plan: "",
};

const regions = [
    "서울", "경기", "인천", "부산", "대구", "대전",
    "광주", "울산", "세종", "강원", "충북", "충남",
    "전북", "전남", "경북", "경남", "제주",
];

export default function StepForm() {
    const router = useRouter();
    const [step, setStep] = useState(0);
    const [profile, setProfile] = useState<UserProfile>(defaultProfile);
    const [matchedCount, setMatchedCount] = useState(0);

    const update = <K extends keyof UserProfile>(
        key: K,
        value: UserProfile[K]
    ) => {
        setProfile((prev) => ({ ...prev, [key]: value }));
    };

    const nextStep = () => {
        if (step === 0) setMatchedCount(5);
        if (step === 1) setMatchedCount(3);
        if (step < ONBOARDING_STEPS.length - 1) {
            setStep(step + 1);
        } else {
            // 완료
            saveProfile(profile);
            router.push("/");
        }
    };

    const prevStep = () => {
        if (step > 0) setStep(step - 1);
    };

    const stepData = ONBOARDING_STEPS[step];
    const progress = ((step + 1) / ONBOARDING_STEPS.length) * 100;

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 300 : -300,
            opacity: 0,
        }),
        center: { x: 0, opacity: 1 },
        exit: (direction: number) => ({
            x: direction > 0 ? -300 : 300,
            opacity: 0,
        }),
    };

    return (
        <div className="min-h-screen flex flex-col bg-white">
            {/* Progress Bar */}
            <div className="px-5 pt-6">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-400 font-medium">
                        {step + 1} / {ONBOARDING_STEPS.length}
                    </span>
                    {matchedCount > 0 && step > 0 && (
                        <motion.span
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-coral font-bold flex items-center gap-1"
                        >
                            <Sparkles className="w-3 h-3" />
                            이 정보로 {matchedCount}개의 혜택을 더 찾았어요!
                        </motion.span>
                    )}
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-coral to-coral-dark rounded-full"
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
            </div>

            {/* Step Content */}
            <div className="flex-1 px-5 py-8 overflow-hidden">
                <AnimatePresence mode="wait" custom={1}>
                    <motion.div
                        key={step}
                        custom={1}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        <h2 className="text-xl font-bold text-gray-900 mb-1">
                            {stepData.title}
                        </h2>
                        <p className="text-sm text-gray-500 mb-8">{stepData.subtitle}</p>

                        {/* Step 1: 기본 정보 */}
                        {step === 0 && (
                            <div className="space-y-6">
                                {/* 출생년도 */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        출생년도
                                    </label>
                                    <input
                                        type="number"
                                        value={profile.birthYear}
                                        onChange={(e) =>
                                            update("birthYear", parseInt(e.target.value))
                                        }
                                        min={1970}
                                        max={2008}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-coral focus:ring-2 focus:ring-coral-100 outline-none text-sm transition-all"
                                        placeholder="예: 1997"
                                    />
                                </div>

                                {/* 거주지 */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        거주 지역
                                    </label>
                                    <div className="grid grid-cols-4 gap-2">
                                        {regions.map((r) => (
                                            <button
                                                key={r}
                                                onClick={() => update("region", r)}
                                                className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${profile.region === r
                                                        ? "bg-coral text-white shadow-sm"
                                                        : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                                                    }`}
                                            >
                                                {r}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* 혼인 여부 */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        혼인 여부
                                    </label>
                                    <div className="grid grid-cols-4 gap-2">
                                        {(["미혼", "기혼", "한부모", "이혼"] as const).map((s) => (
                                            <button
                                                key={s}
                                                onClick={() => update("maritalStatus", s)}
                                                className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${profile.maritalStatus === s
                                                        ? "bg-coral text-white shadow-sm"
                                                        : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                                                    }`}
                                            >
                                                {s}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 2: 소득/주거 */}
                        {step === 1 && (
                            <div className="space-y-6">
                                {/* 자녀 여부 */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        자녀 여부
                                    </label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {[
                                            { label: "있어요 👶", value: true },
                                            { label: "없어요", value: false },
                                        ].map((opt) => (
                                            <button
                                                key={String(opt.value)}
                                                onClick={() => update("hasChildren", opt.value)}
                                                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${profile.hasChildren === opt.value
                                                        ? "bg-coral text-white shadow-sm"
                                                        : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                                                    }`}
                                            >
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* 고용 상태 */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        현재 상태
                                    </label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {(
                                            ["취업", "미취업", "프리랜서", "자영업", "학생"] as const
                                        ).map((s) => (
                                            <button
                                                key={s}
                                                onClick={() => update("employmentStatus", s)}
                                                className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${profile.employmentStatus === s
                                                        ? "bg-coral text-white shadow-sm"
                                                        : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                                                    }`}
                                            >
                                                {s}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* 월 소득 */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        월 소득 (만원)
                                    </label>
                                    <input
                                        type="number"
                                        value={profile.monthlyIncome}
                                        onChange={(e) =>
                                            update("monthlyIncome", parseInt(e.target.value) || 0)
                                        }
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-coral focus:ring-2 focus:ring-coral-100 outline-none text-sm transition-all"
                                        placeholder="예: 200"
                                    />
                                </div>

                                {/* 주거 형태 */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        주거 형태
                                    </label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {(
                                            ["자가", "전세", "월세", "기숙사", "무주택"] as const
                                        ).map((h) => (
                                            <button
                                                key={h}
                                                onClick={() => update("housingType", h)}
                                                className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${profile.housingType === h
                                                        ? "bg-coral text-white shadow-sm"
                                                        : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                                                    }`}
                                            >
                                                {h}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* 월세 금액 (월세 선택 시) */}
                                {profile.housingType === "월세" && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                    >
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            월세 금액 (만원)
                                        </label>
                                        <input
                                            type="number"
                                            value={profile.monthlyRent}
                                            onChange={(e) =>
                                                update("monthlyRent", parseInt(e.target.value) || 0)
                                            }
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-coral focus:ring-2 focus:ring-coral-100 outline-none text-sm transition-all"
                                            placeholder="예: 50"
                                        />
                                    </motion.div>
                                )}
                            </div>
                        )}

                        {/* Step 3: 서술형 */}
                        {step === 2 && (
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        현재 겪고 있는 어려움이 있나요?
                                        <span className="text-gray-400 ml-1">(선택)</span>
                                    </label>
                                    <textarea
                                        value={profile.difficulties || ""}
                                        onChange={(e) => update("difficulties", e.target.value)}
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-coral focus:ring-2 focus:ring-coral-100 outline-none text-sm transition-all resize-none"
                                        placeholder="예: 월세 부담이 커서 저축을 하기 어려워요..."
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        앞으로의 계획이 있다면 알려주세요
                                        <span className="text-gray-400 ml-1">(선택)</span>
                                    </label>
                                    <textarea
                                        value={profile.plan || ""}
                                        onChange={(e) => update("plan", e.target.value)}
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-coral focus:ring-2 focus:ring-coral-100 outline-none text-sm transition-all resize-none"
                                        placeholder="예: 자격증을 따서 더 안정적인 직장을 구하고 싶어요..."
                                    />
                                </div>

                                <div className="bg-coral-50 rounded-xl p-4">
                                    <p className="text-sm text-coral-700 leading-relaxed">
                                        💡 이 내용은 보조금 신청서 초안 작성에 활용돼요.
                                        입력하지 않아도 괜찮아요!
                                    </p>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Navigation Buttons */}
            <div className="px-5 pb-8 pt-4 flex gap-3">
                {step > 0 && (
                    <button
                        onClick={prevStep}
                        className="flex items-center justify-center gap-1 px-6 py-3.5 rounded-2xl bg-gray-50 text-gray-600 font-medium text-sm hover:bg-gray-100 transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        이전
                    </button>
                )}
                <button
                    onClick={nextStep}
                    className="flex-1 flex items-center justify-center gap-1 py-3.5 rounded-2xl bg-coral text-white font-bold text-sm shadow-[0_4px_16px_rgba(255,138,138,0.3)] hover:bg-coral-dark transition-colors"
                >
                    {step === ONBOARDING_STEPS.length - 1 ? (
                        <>
                            완료하고 혜택 보기
                            <Sparkles className="w-4 h-4" />
                        </>
                    ) : (
                        <>
                            다음
                            <ChevronRight className="w-4 h-4" />
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
