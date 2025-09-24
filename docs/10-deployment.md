# 10. 배포 및 운영 (Deployment & Operations)

## 📋 개요
애플리케이션을 프로덕션 환경에 배포하고 운영하기 위한 인프라와 프로세스를 구축합니다.

## ✅ Task 목록

### 10.1 배포 환경 설정
- [ ] **10.1.1** Vercel 프로젝트 설정
  - Vercel 계정 연결
  - GitHub 리포지토리 연결
  - 환경변수 설정
- [ ] **10.1.2** 도메인 설정
  - 커스텀 도메인 연결
  - SSL 인증서 설정
  - DNS 설정
- [ ] **10.1.3** 환경별 설정
  - 개발/스테이징/프로덕션 환경 분리
  - 환경별 환경변수 관리
  - 빌드 설정 최적화

### 10.2 CI/CD 파이프라인 구축
- [ ] **10.2.1** GitHub Actions 워크플로우
  - 자동 테스트 실행
  - 코드 품질 검사 (ESLint, Prettier)
  - 자동 배포 트리거
- [ ] **10.2.2** 배포 전략 설정
  - 브랜치별 배포 전략
  - 프리뷰 배포 설정
  - 롤백 전략
- [ ] **10.2.3** 배포 알림 설정
  - Slack/Discord 배포 알림
  - 배포 상태 모니터링
  - 에러 알림 설정

### 10.3 Supabase 프로덕션 설정
- [ ] **10.3.1** 프로덕션 데이터베이스 설정
  - 프로덕션 Supabase 프로젝트 생성
  - 데이터베이스 마이그레이션 실행
  - RLS 정책 적용
- [ ] **10.3.2** Storage 설정
  - 프로덕션 Storage 버킷 설정
  - CDN 설정
  - 이미지 최적화 설정
- [ ] **10.3.3** 보안 설정
  - API 키 보안 관리
  - CORS 설정
  - Rate Limiting 설정

### 10.4 n8n 프로덕션 설정
- [ ] **10.4.1** n8n 인스턴스 배포
  - 클라우드 n8n 또는 자체 호스팅
  - 워크플로우 배포
  - 환경변수 설정
- [ ] **10.4.2** 웹훅 보안 설정
  - 웹훅 인증 설정
  - Rate Limiting 설정
  - 에러 모니터링
- [ ] **10.4.3** AI 서비스 연동
  - AI 분석 서비스 API 키 설정
  - 폴백 전략 설정
  - 비용 모니터링

### 10.5 모니터링 및 로깅
- [ ] **10.5.1** 애플리케이션 모니터링
  - Vercel Analytics 설정
  - 에러 추적 (Sentry 또는 유사 서비스)
  - 성능 모니터링
- [ ] **10.5.2** 로깅 시스템
  - 구조화된 로깅 설정
  - 로그 수집 및 분석
  - 알림 설정
- [ ] **10.5.3** 사용자 분석
  - Google Analytics 설정
  - 사용자 행동 추적
  - 성과 지표 모니터링

### 10.6 백업 및 복구
- [ ] **10.6.1** 데이터 백업
  - Supabase 자동 백업 설정
  - 이미지 파일 백업
  - 백업 검증 프로세스
- [ ] **10.6.2** 재해 복구 계획
  - 복구 절차 문서화
  - RTO/RPO 목표 설정
  - 복구 테스트 실행
- [ ] **10.6.3** 데이터 마이그레이션
  - 개발 → 프로덕션 데이터 마이그레이션
  - 스키마 변경 관리
  - 무중단 배포 전략

### 10.7 성능 최적화
- [ ] **10.7.1** 프론트엔드 최적화
  - 번들 크기 최적화
  - 이미지 최적화
  - 캐싱 전략
- [ ] **10.7.2** 백엔드 최적화
  - API 응답 시간 최적화
  - 데이터베이스 쿼리 최적화
  - CDN 설정
- [ ] **10.7.3** 모바일 최적화
  - PWA 설정
  - 오프라인 지원
  - 푸시 알림 설정

### 10.8 보안 강화
- [ ] **10.8.1** 보안 헤더 설정
  - CSP (Content Security Policy) 설정
  - HSTS 설정
  - X-Frame-Options 설정
- [ ] **10.8.2** API 보안
  - Rate Limiting 설정
  - API 키 로테이션
  - 입력 검증 강화
- [ ] **10.8.3** 보안 스캔
  - 의존성 취약점 스캔
  - 정적 코드 분석
  - 침투 테스트

### 10.9 운영 문서화
- [ ] **10.9.1** 운영 가이드 작성
  - 배포 절차 문서화
  - 모니터링 가이드
  - 문제 해결 가이드
- [ ] **10.9.2** 사용자 문서
  - 사용자 가이드 작성
  - FAQ 작성
  - 문제 해결 가이드
- [ ] **10.9.3** 개발자 문서
  - API 문서 작성
  - 개발 환경 설정 가이드
  - 기여 가이드

## 🔗 의존성
- **선행 조건**: 01-project-setup.md, 09-testing.md
- **후행 Task**: 없음 (프로젝트 완료)

## 📝 구현 세부사항

### 배포 설정 예시
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Install dependencies
        run: pnpm install
      - name: Run tests
        run: pnpm test
      - name: Build
        run: pnpm build
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

### 환경변수 설정
```bash
# .env.production
NEXT_PUBLIC_SUPABASE_URL=your_production_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_anon_key
N8N_WEBHOOK_URL=your_production_n8n_webhook_url
```

## 🎯 운영 목표
- **가용성**: 99.9% 이상
- **응답 시간**: 평균 2초 이내
- **보안**: 정기적인 보안 스캔 및 업데이트
- **모니터링**: 실시간 상태 모니터링 및 알림
