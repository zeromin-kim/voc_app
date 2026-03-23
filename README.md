# VOC App

VOC 접수부터 Jira 티켓 생성, Git 브랜치 연결, Jenkins 빌드 실행까지 한 흐름으로 관리하는 웹 애플리케이션입니다.

현재 목표는 다음 두 가지입니다.

- 로컬 개발 환경이 바로 뜨는 것
- 1차 기능이 실제로 동작하는 최소 구조를 만드는 것

기술 스택은 단순하게 시작합니다.

- Backend: Go
- Frontend: React + Vite + TypeScript
- Infra: Docker Compose + PostgreSQL 16

인증과 OAuth2는 첫 버전 범위에서 제외하지만, 나중에 붙이기 쉽도록 백엔드 구조는 분리해 둡니다.

## 1차 범위

- VOC CRUD
- Jira 이슈 생성
- Git 브랜치 생성
- Jenkins 빌드 실행
- History 저장

## 프로젝트 구조

```text
.
├── README.md
├── .env.example
├── .gitignore
├── backend
│   ├── README.md
│   ├── cmd
│   │   └── api
│   ├── internal
│   │   ├── app
│   │   ├── domain
│   │   ├── handler
│   │   ├── repository
│   │   └── service
│   └── pkg
├── docs
│   ├── architecture.md
│   └── setup-mac.md
├── frontend
│   ├── README.md
│   ├── public
│   └── src
│       ├── api
│       ├── app
│       ├── components
│       ├── features
│       ├── lib
│       ├── pages
│       └── types
└── infra
    ├── README.md
    ├── docker-compose.yml
    └── postgres
        └── init
```

## 빠른 시작

1. `.env.example`을 참고해 `.env`를 만듭니다.
2. PostgreSQL을 실행합니다.
3. 백엔드와 프론트엔드 프로젝트를 각각 초기화합니다.

로컬 DB 실행:

```bash
cd infra
docker compose up -d
```

문서:

- Mac 개발 환경 설정: [docs/setup-mac.md](/Users/zeromin/workspace/voc-app/docs/setup-mac.md)
- 초기 아키텍처 메모: [docs/architecture.md](/Users/zeromin/workspace/voc-app/docs/architecture.md)
- 백엔드 메모: [backend/README.md](/Users/zeromin/workspace/voc-app/backend/README.md)
- 프론트엔드 메모: [frontend/README.md](/Users/zeromin/workspace/voc-app/frontend/README.md)
- 인프라 메모: [infra/README.md](/Users/zeromin/workspace/voc-app/infra/README.md)
