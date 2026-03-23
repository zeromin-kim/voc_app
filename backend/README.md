# Backend

Go 백엔드 초기 구조입니다. 현재 목표는 로컬에서 서버가 뜨고, `/health`가 동작하며, PostgreSQL 연결 구조가 준비된 상태를 만드는 것입니다.

## 사용 기술

- Go
- Gin
- GORM
- PostgreSQL
- godotenv

## 구조

```text
backend
├── .env.example
├── .gitignore
├── README.md
├── cmd
│   └── server
│       └── main.go
├── go.mod
├── go.sum
└── internal
    ├── config
    │   └── config.go
    ├── database
    │   └── db.go
    └── server
        ├── handler
        │   └── health_handler.go
        └── router.go
```

## 환경 변수 설정

샘플 파일을 복사해 `.env`를 만듭니다.

```bash
cd backend
cp .env.example .env
```

기본 값:

```env
APP_PORT=8080
DB_HOST=localhost
DB_PORT=5432
DB_USER=voc_user
DB_PASSWORD=voc_pass
DB_NAME=voc_app
```

## 필요한 패키지 설치

Go 모듈 의존성을 정리합니다.

```bash
cd backend
go mod tidy
```

## 실행 방법

PostgreSQL이 먼저 실행 중이어야 합니다. 앱 시작 시 DB 연결을 시도하고, 실패하면 서버 시작을 중단합니다.

```bash
cd backend
go run ./cmd/server
```

기본 포트는 `8080`입니다.

## health check 확인

서버 실행 후 아래 명령으로 확인합니다.

```bash
curl http://localhost:8080/health
```

예상 응답:

```json
{
  "status": "ok"
}
```

## 로컬 개발 메모

- 나중에 Air를 붙일 수 있도록 `cmd/server` 진입점을 단순하게 유지했습니다.
- 아직 마이그레이션은 추가하지 않았습니다.
- 아직 VOC CRUD, Jira, Git, Jenkins 기능은 추가하지 않았습니다.

## 다음 추천 작업

1. Docker Compose 기반 PostgreSQL 실행 확인
2. Air 설정 추가
3. VOC 도메인과 기본 API 추가
