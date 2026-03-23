# Infra

로컬 개발용 인프라 리소스를 둡니다.

현재 범위:

- PostgreSQL 16 Docker Compose

추가 가능 항목:

- 로컬 Jenkins
- DB 마이그레이션 도구
- 테스트용 mock 서비스

## 실행

```bash
cd infra
docker compose up -d
docker compose ps
```

## 중지

```bash
cd infra
docker compose down
```
