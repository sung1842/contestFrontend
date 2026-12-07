import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from "./apiConfig";

// 1. Context 생성
const AuthContext = createContext();

// 2. Context를 쉽게 사용할 수 있도록 커스텀 훅 생성
export const useAuth = () => {
    return useContext(AuthContext);
};

// 3. Provider 컴포넌트 정의
const AuthProvider = ({ children }) => { // export 제거
    // authUser: 로그인 성공 시 서버에서 받은 사용자 정보 (user_id, user_nick 등)
    // 초기에는 세션/로컬 스토리지 등에서 로드 시도
    const [authUser, setAuthUser] = useState(null);
    const isAuthenticated = !!authUser; // authUser가 null이 아니면 true

    const backendUrl = API_BASE_URL; // 백엔드 기본 URL

    // 초기 인증 상태 확인 (새로고침 시 세션 유효성 검사)
    useEffect(() => {
        // 백엔드에 현재 세션 정보를 확인하는 API 호출 (예: /user/checkAuth)
        const checkAuthStatus = async () => {
            try {
                // withCredentials: true를 사용하여 세션 쿠키를 함께 보냅니다.
                const res = await axios.get(`${backendUrl}/user/checkAuth`, {
                    withCredentials: true,
                });
                
                // 서버가 인증된 사용자 정보를 반환하면, 상태를 업데이트합니다.
                if (res.data && res.data.isLoggedIn) {
                    setAuthUser(res.data.userVO); // 서버 응답에서 사용자 VO 데이터를 사용
                } else {
                    setAuthUser(null);
                }
            } catch (error) {
                console.error("인증 상태 확인 실패:", error);
                setAuthUser(null);
            }
        };

        checkAuthStatus();
    }, []);

    // 로그인 처리 함수
    const login = (userData) => {
        // 로그인 성공 후 서버에서 받은 사용자 정보를 저장
        setAuthUser(userData); 
    };

    // 로그아웃 처리 함수
    const logout = async () => {
        try {
            await axios.post(`${backendUrl}/user/logout`, {}, { withCredentials: true });
            setAuthUser(null); // 사용자 정보 초기화
        } catch (error) {
            console.error("로그아웃 실패:", error);
            // 에러가 나더라도 클라이언트 상태는 초기화
            setAuthUser(null); 
        }
    };

    const value = {
        authUser,
        isAuthenticated,
        login,
        logout,
        backendUrl,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider; // AuthProvider를 기본 내보내기로 변경했습니다.
