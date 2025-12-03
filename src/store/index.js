import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice"; // authSlice.js 파일에서 리듀서를 임포트

// Redux 스토어를 구성합니다.
export const store = configureStore({
  reducer: {
    // "auth"라는 이름으로 authReducer를 등록하여 상태를 관리합니다.
    auth: authReducer,
    // 필요하다면 여기에 다른 Slice의 리듀서를 추가할 수 있습니다.
  },
  // 개발 환경에서만 Redux DevTools를 사용하도록 설정
  devTools: process.env.NODE_ENV !== "production",
});
