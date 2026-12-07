/**
=========================================================
* Material Kit 2 React - v2.1.0
=========================================================
* (기존 주석 생략)
*/

import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import CircularProgress from "@mui/material/CircularProgress";

// --- Redux 및 Axios 관련 Import ---
import { useDispatch } from "react-redux";
import axios from "axios";
import { login } from "./store/authSlice"; // Redux login 액션

import theme from "assets/theme";
import Presentation from "layouts/pages/presentation";
import routes from "routes";
import Login from "./pages/login/Login";
import TwinStar from "./pages/FindTwinStar/TwinStar";
import MyPage from "pages/MyPage";
import FashionAnalysis from "pages/FashionAnalysis";
import { API_BASE_URL } from "./apiConfig";

export default function App() {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  // --- 앱 로딩 상태 관리 ---
  // 인증 확인 전까지 화면 깜빡임을 방지하기 위한 로딩 상태
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  // 1. 기존 스크롤 초기화 useEffect (유지)
  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
  }, [pathname]);

  // --- ★★★ 로그인 상태 유지 로직 (가장 중요) ★★★ ---
  // 2. 앱이 처음 실행될 때 한 번만 실행되는 useEffect
  useEffect(() => {
    // 비동기 함수로 인증 상태를 초기화
    const initializeAuth = async () => {
      // 1. localStorage에서 accessToken을 가져옵니다.
      const token = localStorage.getItem("accessToken");

      // 2. 토큰이 존재한다면, 서버에 유효성 검사를 요청합니다.
      if (token) {
        try {
          // 3. 토큰을 헤더에 담아 프로필 정보를 요청합니다.
          const profileResponse = await axios.get(`${API_BASE_URL}/user/profile`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          // 4. 성공적으로 사용자 정보를 받으면 Redux 상태를 업데이트하여 로그인 상태를 복원합니다.
          dispatch(login(profileResponse.data));
        } catch (error) {
          // 5. 토큰이 유효하지 않거나(만료 등) 서버에서 에러가 발생하면 토큰을 삭제합니다.
          console.error("Token validation failed:", error);
          localStorage.removeItem("accessToken");
        }
      }
      // 6. 모든 인증 확인 절차가 끝나면 로딩 상태를 false로 변경합니다.
      setIsAuthLoading(false);
    };

    initializeAuth();
  }, [dispatch]); // dispatch는 변경되지 않으므로 사실상 한 번만 실행됩니다.

  const getRoutes = (allRoutes) =>
    allRoutes.map((route) => {
      if (route.collapse) {
        return getRoutes(route.collapse);
      }
      if (route.route) {
        return <Route exact path={route.route} element={route.component} key={route.key} />;
      }
      return null;
    });

  // --- 로딩 중일 때 로딩 화면 표시 ---
  // isAuthLoading이 true이면, 화면 깜빡임 방지를 위해 로딩 화면을 보여줍니다.
  if (isAuthLoading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </div>
    );
  }

  // --- 로딩 완료 후 메인 콘텐츠 렌더링 ---
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        {getRoutes(routes)}
        <Route path="/twinstar/presentation" element={<Presentation />} />
        <Route path="/twinstar/*" element={<Navigate to="/twinstar/presentation" />} />
        <Route path="/twinstar/login" element={<Login />} />
        <Route path="/twinStar/capture" element={<TwinStar />} />
        <Route path="/twinStar/mypage" element={<MyPage />} />
        <Route path="/twinStar/fashionanalysis" element={<FashionAnalysis />} />
      </Routes>
    </ThemeProvider>
  );
}
