# Architecture

첫 버전은 단순한 단일 백엔드 + 단일 프론트엔드 구조를 유지합니다.

## 목표

- VOC 처리 흐름을 실제로 동작하게 만들 것
- 외부 연동은 복잡한 이벤트 기반 구조 대신 서비스 호출로 시작할 것
- 인증/OAuth2는 나중에 붙일 수 있도록 진입 지점만 열어둘 것

## 1차 범위

- VOC CRUD
- Jira 티켓 생성
- Git 브랜치 생성
- Jenkins 빌드 실행
- History 저장

## 핵심 엔티티

### Project

프로젝트 단위 설정과 연동 기준 정보를 가집니다.

예시 필드:

- `id`
- `name`
- `key`
- `repository_url`
- `default_branch`
- `created_at`
- `updated_at`

### VOC

사용자 요청 또는 이슈 접수의 기본 단위입니다.

예시 필드:

- `id`
- `project_id`
- `title`
- `description`
- `status`
- `jira_issue_key`
- `git_branch_name`
- `last_build_id`
- `created_at`
- `updated_at`

### IntegrationSetting

프로젝트별 외부 시스템 연결 설정입니다.

예시 필드:

- `id`
- `project_id`
- `jira_base_url`
- `jira_project_key`
- `git_provider`
- `repository_owner`
- `repository_name`
- `jenkins_base_url`
- `jenkins_job_name`
- `created_at`
- `updated_at`

민감 정보는 첫 버전에서는 `.env` 기반으로 관리하고, DB에는 최소 설정만 둡니다.

### BuildExecution

Jenkins 빌드 실행 이력을 관리합니다.

예시 필드:

- `id`
- `voc_id`
- `jenkins_job_name`
- `build_number`
- `status`
- `started_at`
- `finished_at`

### History

주요 액션 기록을 저장합니다.

예시 필드:

- `id`
- `voc_id`
- `action_type`
- `summary`
- `detail`
- `created_at`

## 백엔드 구조

단순한 레이어 구조로 시작합니다.

- `handler`: HTTP 요청/응답
- `service`: VOC 처리, Jira 생성, Git 브랜치 생성, Jenkins 실행 같은 유스케이스
- `repository`: PostgreSQL 접근
- `domain`: 엔티티와 상태값

OAuth2가 들어오면 `app` 또는 별도 `auth` 패키지를 추가하는 정도로 확장합니다.

## 주요 흐름

### 1. VOC 생성

1. 프론트엔드가 VOC 생성 요청
2. 백엔드가 `voc` 저장
3. `history`에 생성 이벤트 저장

### 2. Jira 티켓 생성

1. 특정 VOC에 대해 Jira 생성 요청
2. 백엔드가 Jira API 호출
3. 반환된 이슈 키를 `voc.jira_issue_key`에 저장
4. `history`에 기록

### 3. Git 브랜치 생성

1. 특정 VOC에 대해 브랜치 생성 요청
2. 백엔드가 Git 제공자 API 또는 로컬 Git 명령 실행
3. 생성된 브랜치명을 `voc.git_branch_name`에 저장
4. `history`에 기록

### 4. Jenkins 빌드 실행

1. 특정 VOC에 대해 빌드 실행 요청
2. 백엔드가 Jenkins job 트리거
3. `build_execution` 저장
4. `voc.last_build_id` 갱신
5. `history`에 기록

## 비범위

초기 버전에서 제외:

- 사용자/권한 관리
- OAuth2 로그인
- 메시지 큐
- 마이크로서비스 분리
- 복잡한 워크플로 엔진

## 로컬 개발 우선 원칙

- 외부 연동이 준비되지 않은 경우 mock 또는 환경 변수 기반 stub로 대체 가능
- DB는 PostgreSQL 하나로 시작
- 배포보다 로컬 실행과 기능 검증을 우선
