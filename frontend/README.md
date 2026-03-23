# Frontend

React + Vite + TypeScript 프론트엔드 영역입니다.

현재 목표는 UI 라이브러리 없이 가장 단순한 화면으로 백엔드 API 연결을 확인하는 것입니다.

## 현재 포함된 범위

- Vite 기반 React + TypeScript 프로젝트
- 기본 페이지 1개
- 백엔드 `/health` 호출 예제
- Vite dev server proxy 설정

## 구조

```text
frontend
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── src
    ├── App.tsx
    ├── index.css
    └── main.tsx
```

## 실행 방법

백엔드가 먼저 `8080` 포트에서 실행 중이어야 합니다.

```bash
cd frontend
npm install
npm run dev
```

브라우저:

```text
http://localhost:5173
```

현재 프론트엔드는 Vite proxy를 통해 `/health` 요청을 `http://localhost:8080/health`로 전달합니다.

## 확인 포인트

정상 연결 시 화면에 아래와 비슷한 응답이 표시됩니다.

```json
{
  "app": "voc-app-backend",
  "db": {
    "host": "localhost",
    "name": "voc_app",
    "port": "5432"
  },
  "status": "ok"
}
```

## 다음 단계

1. API 호출 코드를 `src/api`로 분리
2. VOC 목록 화면 추가
3. VOC 등록/상세 화면 추가

처음 버전은 API 연결 확인이 우선이므로 구조를 작게 유지합니다.
