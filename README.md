1. 기존 디자인을 이용해서 동물상 매칭 컨셉에 맞게 전반적인 디자인 수정 후 사용
    기존 디자인 : # [Material Kit 2 React](http://demos.creative-tim.com/material-kit-react/#/?ref=readme-mkr) [![Tweet](https://img.shields.io/twitter/url/http/shields.io.svg?style=social&logo=twitter)](https://twitter.com/intent/tweet?url=https://www.creative-tim.com/product/material-kit-react&text=Check%20Material%20kit%20React%20made%20by%20@CreativeTim%20#webdesign%20#kit%20#materialdesign%20#react%20https://www.creative-tim.com/product/material-kit-react)
2. react, styledCSS를 사용
3. 웹캠 접근하여 캡처하는 기능
4. axios를 이용하여 백엔드와 연결

---

## 🚀 처음 다운받아서 실행하기

이 저장소에는 비밀값이 들어있지 않으며, 백엔드 주소 같은 환경별 값은 `.env` 로 설정합니다.

### 0. 준비물
- Node.js 18 또는 20 (`node -v` 로 확인), npm
- 백엔드 서버 [contestBackend](https://github.com/sung1842/contestBackend) 가 실행 중이어야 로그인·분석 기능이 동작합니다. (백엔드 README 참고)
- 웹캠 (동물상 분석 기능용). 브라우저에서 카메라 권한을 허용해야 하며, `localhost` 또는 `https` 주소에서만 동작합니다.

### 1. 받기 & 설치

```bash
git clone https://github.com/sung1842/contestFrontend.git
cd contestFrontend
npm install
```

### 2. .env 만들기

```bash
cp .env.example .env
```

| 변수 | 필수 | 설명 | 기본값 |
|---|---|---|---|
| `REACT_APP_API_BASE_URL` | | 백엔드 API 주소 (끝에 `/` 없이) | `http://localhost:9998/twinstar` |
| `DANGEROUSLY_DISABLE_HOST_CHECK` | | 개발 서버를 localhost 가 아닌 주소로 열 때만 `true` | 사용 안 함 |

백엔드를 본인 PC(기본 포트 9998)에서 실행한다면 `.env` 를 만들지 않아도 기본값으로 동작합니다.

> ⚠️ `REACT_APP_` 으로 시작하는 값은 빌드 결과(브라우저)에 그대로 들어가 누구나 볼 수 있습니다. API 키·비밀번호는 여기에 넣지 말고 백엔드에서만 관리하세요.

### 3. 실행

```bash
npm start        # 개발 서버: http://localhost:3000
npm run build    # 배포용 빌드 (build/ 폴더)
```

환경변수를 바꾼 뒤에는 개발 서버를 **다시 시작**해야 반영됩니다.

### 문제 해결
- 로그인/분석 요청이 실패하면 백엔드가 켜져 있는지, `REACT_APP_API_BASE_URL` 이 맞는지 확인하세요.
- 브라우저 콘솔에 CORS 오류가 나면 백엔드 `.env` 의 `CORS_ALLOWED_ORIGINS` 에 프론트 주소(`http://localhost:3000`)가 들어 있는지 확인하세요.
