import { createSlice } from "@reduxjs/toolkit";

// 초기 상태 정의
const initialState = {
  isAuthenticated: false, // 로그인 여부
  userInfo: null, // 로그인한 사용자 정보 (객체)
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // 로그인 액션: 성공 시 isAuthenticated를 true로, userInfo를 payload로 설정
    login: (state, action) => {
      state.isAuthenticated = true;
      state.userInfo = action.payload; // payload에는 { userId, userName, ... }가 담김
    },
    // 로그아웃 액션: 모든 상태를 초기값으로 리셋
    logout: (state) => {
      state.isAuthenticated = false;
      state.userInfo = null;
    },
  },
});

// 액션 생성자들을 export
export const { login, logout } = authSlice.actions;

// reducer를 export
export default authSlice.reducer;
