# 03. 사용자 인증 시스템 (Authentication)

## 📋 개요
Supabase Auth를 활용한 사용자 인증 시스템을 구현합니다.

## ✅ Task 목록

### 3.1 인증 컴포넌트 개발
- [ ] **3.1.1** 로그인 컴포넌트 개발
  - 이메일/비밀번호 입력 폼
  - 유효성 검사 및 에러 처리
  - 로딩 상태 관리
- [ ] **3.1.2** 회원가입 컴포넌트 개발
  - 이메일/비밀번호 입력 폼
  - 비밀번호 확인 기능
  - 이메일 중복 검사
- [ ] **3.1.3** 로그아웃 기능 구현
  - 로그아웃 버튼 및 처리 로직
  - 세션 정리

### 3.2 인증 상태 관리
- [ ] **3.2.1** 인증 상태 관리 Hook 개발
  - useAuth 커스텀 훅 생성 (React 19 호환)
  - 사용자 정보 및 로그인 상태 관리
  - 자동 로그인 상태 복원
- [ ] **3.2.2** 인증 컨텍스트 Provider 구현
  - 전역 인증 상태 관리
  - 자식 컴포넌트에서 인증 정보 접근
- [ ] **3.2.3** Server Components에서의 인증 처리
  - 서버 사이드에서의 사용자 세션 확인
  - 미들웨어를 통한 인증 상태 관리

### 3.3 라우트 보호
- [ ] **3.3.1** 인증이 필요한 페이지 보호
  - 미들웨어 또는 HOC를 통한 라우트 가드
  - 로그인하지 않은 사용자 리다이렉트
- [ ] **3.3.2** 인증된 사용자 리다이렉트 처리
  - 이미 로그인한 사용자의 로그인 페이지 접근 방지

### 3.4 UI/UX 개선
- [ ] **3.4.1** 로그인/회원가입 페이지 디자인
  - 모바일 우선 반응형 디자인
  - 깔끔하고 직관적인 UI
- [ ] **3.4.2** 에러 메시지 및 성공 메시지 표시
  - 사용자 친화적인 메시지
  - 토스트 알림 또는 인라인 메시지

### 3.5 보안 강화
- [ ] **3.5.1** 비밀번호 정책 설정
  - 최소 길이 및 복잡도 요구사항
- [ ] **3.5.2** 이메일 인증 설정 (선택사항)
  - 회원가입 시 이메일 인증 요구

## 🔗 의존성
- **선행 조건**: 01-project-setup.md, 02-database-schema.md
- **후행 Task**: 04-api-integration.md, 05-food-logging.md

## 📝 구현 세부사항

### useAuth Hook 구조 (React 19 호환)
```typescript
interface AuthState {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}
```

### Server Actions를 활용한 인증
```typescript
'use server'

import { createClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'

export async function signInAction(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  
  if (error) {
    return { error: error.message }
  }
  
  return { success: true }
}
```

### 라우트 보호 예시
- `/dashboard` - 인증 필요
- `/login`, `/signup` - 인증된 사용자 접근 제한

## 🆕 최신 인증 패턴
- **Server Actions**: React 19의 Server Actions를 활용한 서버 사이드 인증 처리
- **Middleware**: Next.js 미들웨어를 통한 라우트 보호
- **Server Components**: 서버에서 직접 인증 상태 확인
- **TypeScript**: Supabase의 강화된 TypeScript 지원 활용
