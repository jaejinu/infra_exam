# 1. Base 이미지 설정
FROM node:20-alpine

# 2. 작업 디렉토리 생성
WORKDIR /usr/src/app

# 3. 의존성 파일 복사 및 설치
COPY package*.json ./
RUN npm install

# 4. 소스 코드 복사
COPY . .

# 5. NestJS 빌드 (dist 폴더 생성)
RUN npm run build

# 6. 포트 개방
EXPOSE 3000

# 7. 서버 실행
CMD ["npm", "run", "start:prod"]