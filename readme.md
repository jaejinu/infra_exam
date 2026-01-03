🚀 NestJS + Docker + Helm Kubernetes 프로젝트
이 프로젝트는 NestJS와 PostgreSQL을 기반으로 하며, Docker 및 Helm을 사용하여 Kubernetes(Minikube) 환경에 배포하도록 구성되었습니다.

🌳 1. 형상관리 전략: Gitflow
본 프로젝트는 Gitflow 전략을 사용하여 소스 코드를 관리합니다.

브랜치 구조 및 운영 원칙
master: 제품으로 출시될 수 있는 상태의 코드를 관리하는 메인 브랜치입니다.

develop: 다음 출시 버전을 위해 개발 중인 코드가 모이는 통합 브랜치입니다.

feature/{기능명}: 새로운 기능을 개발하는 브랜치입니다. develop에서 분기하며 개발 완료 후 develop으로 Merge 합니다.

release/{버전번호}: 출시를 준비하는 브랜치입니다. 버그 수정 후 master와 develop에 반영합니다.

hotfix/{문제명}: master 브랜치에서 발생한 긴급 에러를 수정하는 브랜치입니다.

작업 흐름
develop 브랜치에서 feature/user-api 브랜치 생성

기능 개발 및 로컬 테스트 완료

develop 브랜치로 Pull Request 및 Merge

출시 시점이 되면 release 브랜치 생성 및 최종 검토

master로 배포 및 태그(Tag) 생성

🛠 2. 기술 스택
Framework: NestJS

Database: PostgreSQL

ORM: TypeORM

Infrastructure: Docker, Kubernetes (Minikube), Helm

API Docs: Swagger

📦 3. 로컬 개발 환경 실행 (Docker Compose)
Kubernetes 설정 없이 빠르게 확인하려면 Docker Compose를 사용합니다.

Bash

# 컨테이너 빌드 및 실행
docker-compose up --build
API 서버: http://localhost:3000

Swagger: http://localhost:3000/api

☸️ 4. Kubernetes 배포 (Minikube & Helm)
실제 운영 환경과 유사한 K8s 환경에서 배포를 진행합니다.

1) Minikube 시작 및 이미지 준비
Bash

minikube start

# 로컬 이미지를 Minikube 내부로 로드 (중요)
docker build -t infra_exam-app:latest .
minikube image load infra_exam-app:latest
2) Helm을 통한 배포
Bash

# Helm 차트 설치
helm install my-nest-app ./helm-chart

# 설치 상태 확인
kubectl get pods -w
3) 서비스 접속
Bash

# 서비스 URL 확인 및 브라우저 실행
minikube service nest-app-service
접속된 URL 뒤에 /api를 붙여 Swagger를 확인합니다.

📝 5. API 및 데이터 확인 (Postman 테스트)
서버 시작 시 자동으로 홍길동(hong@test.com), 김철수(kim@test.com) 데이터가 생성됩니다.

1) 전체 사용자 및 방문기록 조회
Method: GET

URL: http://{minikube-ip}:30001/users

2) 새 사용자 추가 (Postman 예시)
Method: POST

URL: http://{minikube-ip}:30001/users (컨트롤러 구현 시)

Body (JSON):

JSON

{
  "name": "이영희",
  "email": "lee@example.com"
}
⚠️ 트러블슈팅: ImagePullBackOff 발생 시
Minikube가 이미지를 찾지 못할 경우 아래 설정을 확인하세요.

helm-chart/values.yaml에서 pullPolicy: Never 또는 IfNotPresent 확인.

minikube image ls 명령어로 이미지가 정상적으로 로드되었는지 확인.

kubectl rollout restart deployment nest-app으로 Pod 재시작.