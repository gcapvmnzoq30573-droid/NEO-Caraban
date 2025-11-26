# NEO-Caraban 프로젝트

이 프로젝트는 일반 사용자를 위한 모바일 앱, 관리자를 위한 웹 대시보드, 그리고 이를 지원하는 백엔드 API 서버로 구성된 풀스택 애플리케이션입니다.

## 🚀 기술 스택

- **모바일 앱 (Mobile App):** React Native
- **웹 관리자 (Web Admin):** React, TypeScript, Material-UI (MUI)
- **백엔드 (Backend):** Node.js, Express
- **데이터베이스 (Database):** MariaDB
- **컨테이너 (Container):** Docker, Docker Compose
- **기타 (Libraries):**
    - **모바일:** React Navigation, Axios, Formik
    - **웹:** React Router, React Query, Axios, Recharts
    - **백엔드:** JWT, Bcrypt, Express-Validator, mysql2

## 📁 프로젝트 구조

```
NEO-Caraban/
├── project-root/
│   ├── backend/       # 백엔드 API 서버
│   ├── database/      # DB 스키마 및 초기 데이터
│   ├── mobile/        # React Native 모바일 앱
│   └── web-admin/     # React 웹 관리자 페이지
└── ...
```

## ⚙️ 로컬 환경에서 실행하기

### 1. 사전 준비

- [Node.js](https://nodejs.org/) (v18 이상 권장)
- [Docker](https://www.docker.com/products/docker-desktop/) 및 Docker Compose
- [Git](https://git-scm.com/)
- React Native 개발 환경 (자세한 내용은 [공식 문서](https://reactnative.dev/docs/environment-setup) 참조)

### 2. 프로젝트 클론

```bash
git clone https://github.com/gcapvmnzoq30573-droid/NEO-Caraban.git
cd NEO-Caraban/project-root
```

### 3. 데이터베이스 실행

Docker를 사용하여 MariaDB 데이터베이스 서버를 실행합니다.

```bash
# Docker 환경변수 파일 생성
cp .env.example .env

# Docker 컨테이너 실행
docker-compose up -d
```

### 4. 백엔드 API 서버 실행

새로운 터미널을 열고 다음을 실행합니다.

```bash
cd backend

# 백엔드 환경변수 파일 생성
cp .env.example .env

# 의존성 설치 (최초 1회)
npm install

# 서버 실행
npm run dev
```
API 서버가 `http://localhost:3000`에서 실행됩니다.

### 5. 웹 관리자 페이지 실행

새로운 터미널을 열고 다음을 실행합니다.

```bash
cd web-admin

# 의존성 설치 (최초 1회)
npm install

# 개발 서버 실행
npm start
```
웹 관리자 페이지가 `http://localhost:3001` (또는 다른 포트)에서 실행됩니다.

### 6. 모바일 앱 실행

새로운 터미널을 열고 다음을 실행합니다. (Android/iOS 시뮬레이터 또는 실물 기기 필요)

```bash
cd mobile

# 의존성 설치 (최초 1회)
npm install

# Metro 번들러 실행
npx react-native start
```

그리고 **또 다른 새 터미널**에서 아래 명령어를 실행하여 앱을 빌드하고 실행합니다.

```bash
# Android
npx react-native run-android

# iOS (macOS 전용)
npx react-native run-ios
```

## 🧪 테스트 계정 정보

데이터베이스 초기화 시 다음 테스트 계정이 자동으로 생성됩니다.

- **관리자 계정**
  - **이메일:** `admin@example.com`
  - **비밀번호:** `admin_hashed_password` (실제로는 백엔드에서 해싱된 값과 비교)

- **일반 사용자 계정**
  - **이메일:** `user@example.com`
  - **비밀번호:** `user_hashed_password` (실제로는 백엔드에서 해싱된 값과 비교)

**참고:** `README.md`에 기재된 비밀번호는 단순 문자열이며, 실제 로그인 시에는 백엔드에서 Bcrypt로 암호화된 해시값과 비교하여 검증합니다. 로그인 테스트 시에는 임의의 비밀번호(예: 'password123')를 입력하여 테스트할 수 있습니다. (실제 비밀번호 검증 로직은 `backend/src/controllers/authController.js`에 구현되어 있습니다).
