// 백엔드 API 기본 주소. 값은 프로젝트 루트의 .env (REACT_APP_API_BASE_URL) 에서 읽습니다.
// .env 가 없으면 로컬 개발용 기본값을 사용합니다.
export const API_BASE_URL = (
  process.env.REACT_APP_API_BASE_URL || "http://localhost:9998/twinstar"
).replace(/\/+$/, "");
