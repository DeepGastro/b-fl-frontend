# Federated Learning Management Dashboard

중앙 관리자 대시보드 - AI 가중치 파일 수집 및 합산 모니터링 시스템

## 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 주요 기능

### 1. Dashboard Overview
- 현재 진행 중인 학습 라운드 표시
- 참여 병원 수 및 제출 현황
- 진행률 프로그레스 바

### 2. Hospital Status Table
- 실시간 병원별 제출 현황
- 병원 ID, 전송 시간, 모델 버전, 파일 해시
- 상태별 색상 코드 (완료/대기)

### 3. Aggregation Control
- 수동 AI 합산 트리거
- 실시간 처리 상태 표시

## 설치 및 실행

```bash
# 패키지 설치
npm install

# 개발 서버 실행
npm run dev
```

## 환경 변수 설정

`.env.local` 파일 생성:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## API 연동

백엔드 API 엔드포인트:
- `GET /status` - 시스템 상태 조회
- `POST /aggregate` - AI 합산 트리거
- `POST /submit` - 병원 데이터 제출 (병원 노드용)

## 디자인 컨셉

- **색상 테마**: Deep Blue & Dark Slate
- **애니메이션**: Framer Motion을 활용한 부드러운 전환
- **반응형**: 모바일부터 데스크톱까지 대응
