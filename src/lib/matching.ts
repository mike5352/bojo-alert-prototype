import { Grant, UserProfile } from "@/types";

/**
 * 사용자 프로필과 보조금 자격 요건을 비교하여 매칭 퍼센트를 계산합니다.
 * - 소득 기준 충족: +40%
 * - 연령 기준 충족: +30%
 * - 기타 조건 충족: +30%
 */
export function calculateMatchPercent(
    profile: UserProfile | null,
    grant: Grant
): number {
    if (!profile) return 0;

    let score = 0;
    let totalCriteria = 0;

    const { requirements } = grant;

    // 1. 소득 기준 (40%)
    if (requirements.incomeLimit !== undefined) {
        totalCriteria += 40;
        if (profile.monthlyIncome <= requirements.incomeLimit) {
            score += 40;
        }
    } else {
        // 소득 기준이 없으면 자동 충족
        totalCriteria += 40;
        score += 40;
    }

    // 2. 연령 기준 (30%)
    if (requirements.ageRange) {
        totalCriteria += 30;
        const currentYear = new Date().getFullYear();
        const age = currentYear - profile.birthYear;
        if (age >= requirements.ageRange[0] && age <= requirements.ageRange[1]) {
            score += 30;
        }
    } else {
        totalCriteria += 30;
        score += 30;
    }

    // 3. 기타 조건 (30%) — 혼인상태, 주거형태, 고용상태, 자녀 여부
    const otherChecks: boolean[] = [];

    if (requirements.maritalStatus) {
        otherChecks.push(
            requirements.maritalStatus.includes(profile.maritalStatus)
        );
    }

    if (requirements.housingType) {
        otherChecks.push(
            requirements.housingType.includes(profile.housingType)
        );
    }

    if (requirements.employmentStatus) {
        otherChecks.push(
            requirements.employmentStatus.includes(profile.employmentStatus)
        );
    }

    if (requirements.hasChildren !== undefined) {
        otherChecks.push(requirements.hasChildren === profile.hasChildren);
    }

    if (otherChecks.length > 0) {
        totalCriteria += 30;
        const passedOther =
            otherChecks.filter(Boolean).length / otherChecks.length;
        score += Math.round(30 * passedOther);
    } else {
        totalCriteria += 30;
        score += 30;
    }

    return totalCriteria > 0 ? Math.round((score / totalCriteria) * 100) : 0;
}

/**
 * 프로필 기반 필요 서류 리스트를 반환합니다.
 */
export function getRequiredDocuments(
    profile: UserProfile | null,
    grant: Grant
): { name: string; required: boolean }[] {
    const base = grant.documents.map((doc) => ({
        name: doc,
        required: true,
    }));

    // 프로필이 없으면 기본 서류만
    if (!profile) return base;

    // 주거 관련 추가 서류
    if (profile.housingType === "월세") {
        if (!base.find((d) => d.name === "임대차계약서")) {
            base.push({ name: "임대차계약서", required: true });
        }
        if (!base.find((d) => d.name === "월세 이체내역")) {
            base.push({ name: "월세 이체내역", required: true });
        }
    }

    // 자녀 관련 추가 서류
    if (profile.hasChildren) {
        if (!base.find((d) => d.name === "가족관계증명서")) {
            base.push({ name: "가족관계증명서", required: true });
        }
    }

    return base;
}

/**
 * 신청 사유서 초안을 생성합니다.
 */
export function generateDraft(
    profile: UserProfile,
    grant: Grant
): string {
    const currentYear = new Date().getFullYear();
    const age = currentYear - profile.birthYear;

    const statusMap: Record<string, string> = {
        미취업: "현재 구직 활동 중",
        취업: "현재 직장에 재직 중",
        프리랜서: "프리랜서로 활동 중",
        자영업: "자영업을 운영 중",
        학생: "학업에 전념하고 있는 상태",
    };

    const housingMap: Record<string, string> = {
        월세: `월 ${profile.monthlyRent}만원의 월세 부담`,
        전세: "전세 거주 중",
        자가: "자가 주택 보유",
        기숙사: "기숙사 거주 중",
        무주택: "무주택 상태",
    };

    let draft = `[${grant.title}] 신청 사유서\n\n`;
    draft += `저는 만 ${age}세로, ${profile.region} 지역에 거주하고 있습니다. `;
    draft += `현재 ${statusMap[profile.employmentStatus] || profile.employmentStatus}이며, `;
    draft += `${housingMap[profile.housingType] || profile.housingType}을 안고 있습니다.\n\n`;

    if (profile.monthlyIncome > 0) {
        draft += `월 소득은 약 ${profile.monthlyIncome}만원 수준으로, `;
        draft += `경제적 어려움을 겪고 있습니다.\n\n`;
    }

    if (profile.difficulties) {
        draft += `[현재 상황]\n${profile.difficulties}\n\n`;
    }

    if (profile.plan) {
        draft += `[향후 계획]\n${profile.plan}\n\n`;
    }

    draft += `위와 같은 사유로 '${grant.title}' 지원을 신청하고자 합니다. `;
    draft += `지원을 받게 된다면, 안정적인 생활 기반을 마련하여 `;
    draft += `더 나은 미래를 준비하겠습니다.\n`;

    return draft;
}

/**
 * D-Day를 계산합니다.
 */
export function calculateDDay(endDate: string): number {
    const end = new Date(endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);
    const diff = Math.ceil(
        (end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );
    return diff;
}

/**
 * D-Day 문자열을 포맷합니다.
 */
export function formatDDay(endDate: string): string {
    const dday = calculateDDay(endDate);
    if (dday < 0) return "마감";
    if (dday === 0) return "D-Day";
    return `D-${dday}`;
}

/**
 * localStorage에서 프로필을 가져옵니다.
 */
export function getStoredProfile(): UserProfile | null {
    if (typeof window === "undefined") return null;
    const stored = localStorage.getItem("userProfile");
    if (!stored) return null;
    try {
        return JSON.parse(stored) as UserProfile;
    } catch {
        return null;
    }
}

/**
 * localStorage에 프로필을 저장합니다.
 */
export function saveProfile(profile: UserProfile): void {
    if (typeof window === "undefined") return;
    localStorage.setItem("userProfile", JSON.stringify(profile));
}
