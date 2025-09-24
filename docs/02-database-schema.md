# 02. 데이터베이스 스키마 설계 (Database Schema)

## 📋 개요
Supabase 데이터베이스의 테이블 구조와 관계를 설계하고 구현합니다.

## ✅ Task 목록

### 2.1 데이터베이스 테이블 설계
- [ ] **2.1.1** `users` 테이블 스키마 설계
  - Supabase Auth와 연동되는 사용자 정보 테이블
  - 추가 프로필 정보 필드 정의
- [ ] **2.1.2** `food_logs` 테이블 스키마 설계
  - AI 분석 결과 저장을 위한 메인 테이블
  - JSON 필드를 활용한 영양성분 데이터 구조
- [ ] **2.1.3** `food_items` 테이블 스키마 설계 (선택사항)
  - 개별 음식 아이템 정보 저장
  - food_logs와의 관계 설정

### 2.2 데이터베이스 마이그레이션
- [ ] **2.2.1** Supabase 마이그레이션 파일 생성
- [ ] **2.2.2** 테이블 생성 SQL 작성
- [ ] **2.2.3** 인덱스 및 제약조건 설정
- [ ] **2.2.4** RLS (Row Level Security) 정책 설정

### 2.3 Storage 설정
- [ ] **2.3.1** Supabase Storage 버킷 생성
- [ ] **2.3.2** 이미지 업로드용 폴더 구조 설정
- [ ] **2.3.3** Storage 접근 권한 설정
- [ ] **2.3.4** 이미지 최적화 및 리사이징 정책

### 2.4 타입 정의
- [ ] **2.4.1** Supabase CLI를 통한 자동 TypeScript 타입 생성
- [ ] **2.4.2** 데이터베이스 스키마 기반 커스텀 타입 정의
- [ ] **2.4.3** API 응답 타입 정의
- [ ] **2.4.4** n8n 웹훅 요청/응답 타입 정의
- [ ] **2.4.5** React Server Components용 타입 정의

## 🔗 의존성
- **선행 조건**: 01-project-setup.md
- **후행 Task**: 03-authentication.md, 04-api-integration.md

## 📝 상세 스키마

### food_logs 테이블
```sql
CREATE TABLE food_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  image_url TEXT,
  meal_type TEXT NOT NULL CHECK (meal_type IN ('아침', '점심', '저녁', '간식')),
  ai_analysis JSONB NOT NULL,
  total_calories INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### RLS 정책
- 사용자는 자신의 데이터만 조회/수정 가능
- 이미지 업로드는 인증된 사용자만 가능

## 🆕 최신 Supabase 기능 활용

### TypeScript 타입 자동 생성
```bash
# Supabase CLI를 통한 타입 생성
supabase gen types typescript --project-id=your-project-ref --schema=public,storage > types/supabase.ts
```

### 클라이언트 초기화 (TypeScript 지원)
```typescript
import { createClient } from '@supabase/supabase-js'
import { Database } from './types/supabase'

const supabase = createClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
```

### Server Components에서의 데이터베이스 접근
- Next.js App Router의 Server Components에서 직접 데이터베이스 쿼리
- `unstable_cache`를 활용한 캐싱 전략
- React 19의 `use` Hook을 활용한 비동기 데이터 처리
