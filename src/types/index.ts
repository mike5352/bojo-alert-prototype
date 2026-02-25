// Grant (보조금) 타입
export interface Grant {
    id: string;
    title: string;
    category: GrantCategory;
    target: string;
    amount: string;
    endDate: string; // ISO date string
    originalUrl: string;
    description: string;
    shortDescription: string; // 친근한 한줄 요약
    requirements: GrantRequirements;
    documents: string[];
    tags: string[];
}

export type GrantCategory = "주거" | "일자리" | "육아" | "창업" | "자기계발" | "건강" | "교육";

export interface GrantRequirements {
    incomeLimit?: number; // 월 소득 상한 (만원)
    ageRange?: [number, number]; // [min, max]
    maritalStatus?: string[]; // 해당 혼인 상태
    housingType?: string[]; // 해당 주거 형태
    employmentStatus?: string[]; // 해당 고용 상태
    hasChildren?: boolean;
}

// User (사용자) 타입
export interface User {
    id: string;
    email: string;
    interests: GrantCategory[];
    region: string;
}

// UserProfile (사용자 상세 프로필) 타입
export interface UserProfile {
    // Step 1: 기본 정보
    birthYear: number;
    region: string;
    maritalStatus: "미혼" | "기혼" | "한부모" | "이혼";

    // Step 2: 소득/주거
    hasChildren: boolean;
    childrenCount: number;
    employmentStatus: "취업" | "미취업" | "프리랜서" | "자영업" | "학생";
    monthlyIncome: number; // 만원 단위
    housingType: "자가" | "전세" | "월세" | "기숙사" | "무주택";
    monthlyRent: number; // 만원 단위

    // Step 3: 서술형
    difficulties?: string;
    plan?: string;
}

// AdLog (광고 로그) 타입
export interface AdLog {
    id: string;
    grantId: string;
    isCompleted: boolean;
    timestamp: string;
}

// 카테고리 필터 칩 데이터
export const CATEGORY_CHIPS: { label: string; value: GrantCategory | "전체" }[] = [
    { label: "전체", value: "전체" },
    { label: "#월세지원", value: "주거" },
    { label: "#창업", value: "창업" },
    { label: "#자기계발", value: "자기계발" },
    { label: "#육아", value: "육아" },
    { label: "#일자리", value: "일자리" },
    { label: "#건강", value: "건강" },
    { label: "#교육", value: "교육" },
];

// 온보딩 단계 상수
export const ONBOARDING_STEPS = [
    {
        id: 1,
        title: "기본 정보를 알려주세요",
        subtitle: "몇 가지만 알면 바로 혜택을 찾아드릴게요!",
        fields: ["birthYear", "region", "maritalStatus"],
    },
    {
        id: 2,
        title: "조금 더 알려주세요",
        subtitle: "거의 다 왔어요! 딱 맞는 혜택을 찾을 수 있어요 ✨",
        fields: ["hasChildren", "employmentStatus", "monthlyIncome", "housingType", "monthlyRent"],
    },
    {
        id: 3,
        title: "마지막이에요!",
        subtitle: "이 정보로 신청서 초안도 만들어 드릴게요 💪",
        fields: ["difficulties", "plan"],
    },
];
