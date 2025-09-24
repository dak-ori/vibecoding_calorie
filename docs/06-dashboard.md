# 06. 식단 대시보드 (Dashboard)

## 📋 개요
사용자의 식단 기록을 조회하고 관리할 수 있는 대시보드를 구현합니다.

## ✅ Task 목록

### 6.1 대시보드 레이아웃
- [ ] **6.1.1** 메인 대시보드 페이지 구조 (Server Component 기반)
  - 헤더 (날짜 선택, 사용자 정보)
  - 끼니별 탭 네비게이션
  - 식단 기록 리스트 영역
  - 하단 네비게이션 바
- [ ] **6.1.2** 반응형 레이아웃 구현
  - 모바일 우선 디자인
  - 태블릿 및 데스크톱 대응
  - 터치 친화적 인터페이스
- [ ] **6.1.3** Server Components를 활용한 데이터 로딩
  - 서버에서 직접 데이터베이스 쿼리
  - React 19의 `use` Hook을 활용한 비동기 데이터 처리

### 6.2 날짜별 식단 조회
- [ ] **6.2.1** 날짜 선택 컴포넌트
  - 캘린더 위젯 또는 날짜 피커
  - 오늘/어제/내일 빠른 선택 버튼
  - 날짜별 총 칼로리 표시
- [ ] **6.2.2** 식단 기록 리스트
  - 시간순 정렬된 기록 목록
  - 각 기록의 썸네일 이미지
  - 간단한 음식 정보 미리보기

### 6.3 끼니별 자동 분류 표시
- [ ] **6.3.1** 끼니 탭 네비게이션
  - 아침/점심/저녁/간식 탭
  - 각 끼니별 기록 개수 표시
  - 활성 탭 하이라이트
- [ ] **6.3.2** 끼니별 식단 상세
  - 해당 끼니의 모든 음식 표시
  - 끼니별 총 칼로리 및 영양성분
  - 음식별 상세 정보 카드

### 6.4 영양성분 요약
- [ ] **6.4.1** 일일 영양성분 차트
  - 칼로리, 탄수화물, 단백질, 지방
  - 원형 차트 또는 막대 차트
  - 목표 대비 달성률 표시
- [ ] **6.4.2** 영양성분 상세 정보
  - 각 영양소의 상세 수치
  - 단위별 표시 (g, mg, kcal)
  - 권장 섭취량 대비 비율

### 6.5 식단 기록 상세 보기
- [ ] **6.5.1** 개별 기록 상세 모달/페이지
  - 원본 이미지 표시
  - AI 분석 결과 상세 정보
  - 각 음식별 영양성분
- [ ] **6.5.2** 기록 수정/삭제 기능
  - 잘못된 분석 결과 수정
  - 기록 삭제 기능
  - 수정 이력 관리

### 6.6 데이터 시각화
- [ ] **6.6.1** 주간/월간 통계
  - 일별 칼로리 추이 그래프
  - 끼니별 패턴 분석
  - 평균 섭취량 계산
- [ ] **6.6.2** 음식 카테고리 분석
  - 자주 먹는 음식 TOP 10
  - 음식 카테고리별 분포
  - 영양 균형 분석

### 6.7 검색 및 필터링
- [ ] **6.7.1** 음식명 검색 기능
  - 기록된 음식명으로 검색
  - 실시간 검색 결과
  - 검색 히스토리
- [ ] **6.7.2** 고급 필터링
  - 날짜 범위 필터
  - 칼로리 범위 필터
  - 끼니별 필터

## 🔗 의존성
- **선행 조건**: 01-project-setup.md, 02-database-schema.md, 04-api-integration.md, 05-food-logging.md
- **후행 Task**: 07-notifications.md, 08-settings.md

## 📝 구현 세부사항

### Server Component 기반 대시보드 구조
```typescript
// app/dashboard/page.tsx (Server Component)
import { getFoodLogs } from '@/lib/actions'
import { createClient } from '@supabase/supabase-js'

export default async function DashboardPage() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
  
  // 서버에서 직접 데이터 조회
  const { data: foodLogs } = await supabase
    .from('food_logs')
    .select('*')
    .order('created_at', { ascending: false })
  
  return (
    <div className="dashboard">
      <DashboardHeader />
      <MealTabs foodLogs={foodLogs} />
      <FoodLogList foodLogs={foodLogs} />
    </div>
  )
}
```

### 클라이언트 컴포넌트에서 상태 관리
```typescript
'use client'

import { useState, useTransition } from 'react'
import { updateFoodLogAction } from '@/lib/actions'

interface DashboardState {
  selectedDate: Date;
  selectedMeal: MealType;
  foodLogs: FoodLog[];
  nutritionSummary: NutritionSummary;
}

export function FoodLogCard({ log }: { log: FoodLog }) {
  const [isPending, startTransition] = useTransition()
  
  const handleUpdate = () => {
    startTransition(async () => {
      await updateFoodLogAction(log.id, { /* 수정 데이터 */ })
    })
  }
  
  return (
    <div className="food-log-card">
      <img src={log.image_url} alt="음식 이미지" />
      <div className="food-info">
        <h3>{log.ai_analysis.items[0].foodName}</h3>
        <p>{log.total_calories} kcal</p>
      </div>
      <button onClick={handleUpdate} disabled={isPending}>
        {isPending ? '수정 중...' : '수정'}
      </button>
    </div>
  )
}
```

### 끼니별 데이터 구조
```typescript
interface MealData {
  mealType: '아침' | '점심' | '저녁' | '간식';
  items: FoodItem[];
  totalCalories: number;
  totalNutrition: NutritionSummary;
  timeRange: string;
}
```

## 🆕 최신 대시보드 패턴
- **Server Components**: 서버에서 직접 데이터 로딩으로 초기 로딩 속도 향상
- **Progressive Enhancement**: JavaScript 없이도 기본 기능 작동
- **useTransition**: React 19의 useTransition을 활용한 부드러운 상태 전환
- **Server Actions**: 서버 사이드에서 데이터 수정 처리
- **Streaming**: React 18+의 Suspense를 활용한 점진적 로딩

## 🎯 사용자 경험 목표
- **직관적 탐색**: 한 눈에 오늘의 식단 파악 가능
- **빠른 접근**: 자주 사용하는 기능에 빠른 접근
- **시각적 피드백**: 차트와 그래프로 데이터 이해 용이
- **모바일 최적화**: 터치 인터페이스에 최적화된 디자인
- **즉시 로딩**: Server Components를 통한 빠른 초기 렌더링
