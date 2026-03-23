# Mac 개발 환경 설정

목표는 로컬에서 아래 흐름이 바로 개발 가능하도록 준비하는 것입니다.

- PostgreSQL 실행
- Go 백엔드 실행
- React 프론트엔드 실행

## 1. 필수 도구 설치

Homebrew가 없다면 먼저 설치합니다.

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

권장 도구를 설치합니다.

```bash
brew install go node pnpm docker
brew install --cask docker
```

버전 확인:

```bash
go version
node -v
pnpm -v
docker -v
docker compose version
```

권장 기준:

- Go 1.23+
- Node.js 22+
- pnpm 9+
- Docker Desktop 최신 안정 버전

## 2. 저장소 준비

```bash
git clone <your-repo-url> voc-app
cd voc-app
cp .env.example .env
```

## 3. Docker Desktop 실행

Mac에서는 Docker Desktop을 먼저 켜야 `docker compose`가 정상 동작합니다.

확인:

```bash
docker ps
```

## 4. PostgreSQL 실행

```bash
cd infra
docker compose up -d
docker compose ps
```

기본 접속 정보:

- Host: `localhost`
- Port: `5432`
- Database: `voc_app`
- User: `voc_user`
- Password: `voc_pass`

## 5. 다음 초기화 순서

백엔드:

```bash
cd backend
go mod init github.com/zeromin/voc-app/backend
```

프론트엔드:

```bash
cd frontend
pnpm create vite . --template react-ts
pnpm install
pnpm dev
```

## 6. 권장 개발 순서

1. PostgreSQL 먼저 실행
2. Go 백엔드에서 DB 연결 확인 API 작성
3. React 프론트엔드에서 VOC 목록/등록 화면 작성
4. Jira, Git, Jenkins 연동은 환경 변수 기반으로 순차 연결

## 7. 트러블슈팅

포트 충돌 시:

```bash
lsof -i :5432
```

DB 초기화가 필요하면:

```bash
cd infra
docker compose down -v
docker compose up -d
```

초기 버전에서는 인증이 없으므로 로컬 개발 환경에만 사용합니다.
