# 04. API 통합 및 n8n 웹훅 연동 (API Integration)

## 📋 개요
n8n 웹훅과의 통신 및 API 연동을 위한 백엔드 로직을 구현합니다.

## ✅ Task 목록

### 4.1 API 클라이언트 설정
- [ ] **4.1.1** HTTP 클라이언트 설정
  - Next.js App Router의 fetch API 활용
  - Server Actions를 통한 서버 사이드 API 호출
  - 에러 처리 및 재시도 로직
- [ ] **4.1.2** 환경변수 설정
  - n8n 웹훅 URL 설정
  - API 타임아웃 및 재시도 설정
- [ ] **4.1.3** Server Actions 기반 API 함수 개발
  - React 19의 Server Actions 활용
  - 클라이언트-서버 간 타입 안전한 통신

### 4.2 n8n 웹훅 통신
- [ ] **4.2.1** 이미지 업로드 API 함수 개발
  - multipart/form-data 형식으로 이미지 전송
  - 사용자 ID와 함께 n8n으로 전송
  - 업로드 진행률 표시 (선택사항)
- [ ] **4.2.2** 응답 처리 로직 구현
  - 성공/실패 응답 파싱
  - 에러 코드별 처리 로직
  - 타임아웃 및 네트워크 에러 처리

### 4.3 Supabase API 연동
- [ ] **4.3.1** 데이터 조회 API 함수 개발
  - 사용자별 식단 기록 조회
  - 날짜별 필터링 기능
  - 끼니별 그룹화 기능
- [ ] **4.3.2** 실시간 데이터 동기화
  - Supabase Realtime 구독 설정
  - 새로운 기록 추가 시 자동 업데이트

### 4.4 에러 처리 및 로깅
- [ ] **4.4.1** 통합 에러 처리 시스템
  - API 에러 타입 정의
  - 사용자 친화적 에러 메시지 매핑
  - 에러 로깅 및 모니터링
- [ ] **4.4.2** 로딩 상태 관리
  - 전역 로딩 상태 관리
  - 개별 API 호출별 로딩 상태

### 4.5 타입 정의
- [ ] **4.5.1** API 요청/응답 타입 정의
  - n8n 웹훅 요청 타입
  - AI 분석 결과 응답 타입
  - 에러 응답 타입
- [ ] **4.5.2** API 함수 타입 정의
  - 모든 API 함수의 입력/출력 타입
  - 제네릭 타입 활용

## 🔗 의존성
- **선행 조건**: 01-project-setup.md, 02-database-schema.md, 03-authentication.md
- **후행 Task**: 05-food-logging.md, 06-dashboard.md

## 📝 구현 세부사항

### n8n 웹훅 요청 구조
```typescript
interface FoodAnalysisRequest {
  image: File;
  userId: string;
}

interface FoodAnalysisResponse {
  success: boolean;
  data?: {
    items: FoodItem[];
    summary: NutritionSummary;
  };
  error?: {
    code: string;
    message: string;
  };
}
```

### Server Actions 기반 API 함수 예시
```typescript
'use server'

import { createClient } from '@supabase/supabase-js'

// 이미지 업로드 및 분석 (Server Action)
export async function analyzeFoodImageAction(
  formData: FormData
): Promise<FoodAnalysisResponse> {
  const image = formData.get('image') as File
  const userId = formData.get('userId') as string
  
  // n8n 웹훅으로 이미지 전송
  const response = await fetch(process.env.N8N_WEBHOOK_URL!, {
    method: 'POST',
    body: formData,
  })
  
  return await response.json()
}

// 식단 기록 조회 (Server Component에서 직접 사용)
export async function getFoodLogs(
  userId: string,
  date?: string
): Promise<FoodLog[]> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
  
  const { data, error } = await supabase
    .from('food_logs')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data
}
```

### 클라이언트에서 Server Action 사용
```typescript
'use client'

import { useActionState } from 'react'
import { analyzeFoodImageAction } from './actions'

export function FoodUploadForm() {
  const [state, formAction, isPending] = useActionState(
    analyzeFoodImageAction,
    null
  )
  
  return (
    <form action={formAction}>
      <input type="file" name="image" accept="image/*" />
      <input type="hidden" name="userId" value={userId} />
      <button type="submit" disabled={isPending}>
        {isPending ? '분석 중...' : '식단 분석하기'}
      </button>
    </form>
  )
}
```

## 🆕 최신 API 통합 패턴
- **Server Actions**: React 19의 Server Actions를 활용한 타입 안전한 API 통신
- **Server Components**: 서버에서 직접 데이터베이스 쿼리 및 API 호출
- **useActionState**: 클라이언트에서 Server Action의 상태 관리
- **Form Actions**: HTML Form과 Server Actions의 직접 연동
- **Progressive Enhancement**: JavaScript 없이도 작동하는 기본 기능 제공

## 🚨 주의사항
- n8n 웹훅 URL은 환경변수로 관리
- 이미지 업로드 시 파일 크기 제한 설정
- 네트워크 에러 시 사용자에게 적절한 피드백 제공
- Server Actions는 서버에서만 실행되므로 클라이언트 사이드 로직 제한
