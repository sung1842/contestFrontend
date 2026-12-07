import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import defaultProfileImg from "../../assets/inc/profileEX.png";
import tabBtn from "../../assets/inc/btn_more.png";
import HeaderLogo from "../../components/header/HeaderLogo";
import HeaderTab from "../../components/header/HeaderTab";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/authSlice";
import { API_BASE_URL } from "../../apiConfig";

const HeaderArea = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;

  #headerArea {
    width: 100%;
    max-width: 1280px;
    position: fixed;
    top: 5%;
    z-index: 100;
    height: 60px;
    line-height: 60px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: white;
    background-color: rgba(18, 18, 18);
    border-radius: 30px;
  }

  a,
  span#logout {
    text-decoration-line: none;
    color: white;
  }

  img {
    object-fit: cover;
  }

  ul,
  li {
    list-style-type: none;
    padding-left: 0px;
  }

  #header_tab_tabImg {
    width: 3.5%;
    max-width: 60px;
    margin-left: 30px;
  }

  #header_tab_tabImg:hover {
    transition: filter 0.3s linear;
    filter: invert(79%) sepia(68%) saturate(1436%) hue-rotate(358deg) brightness(103%)
      contrast(104%);
  }

  #header_loginOrMypage {
    width: auto;
    margin-right: 30px;
    font-size: 70%;
    color: white;
    font-family: "Pretendard";
    text-shadow: 2px 2px 2px gray;
    transition: all 0.4s ease-in-out;
  }

  #mypageLogout {
    width: 170px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  #btn_mypage {
    overflow: hidden;
    display: block;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  #btn_login:hover,
  #btn_mypage:hover,
  #logout:hover {
    cursor: pointer;
    background: linear-gradient(45deg, #ffd600, #ff8c00, #ff4500);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.5);
  }

  #profile {
    width: 42px;
    height: 42px;
    margin-right: 3px;
    border-radius: 50%; /* 👈 둥근 모서리 유지 */
    /* border-image 대신 background 속성을 활용 */
    background: white; /* 👈 요소의 배경색 (안쪽을 덮을 색) */
    border: 2px solid transparent;
    background-image: linear-gradient(white, white),
      linear-gradient(45deg, #ffd600, #ff8c00, #ff4500);

    background-origin: border-box;
    /* 배경 클립핑 설정 */
    background-clip: padding-box, border-box;
    /* 👈 이 부분이 핵심!
      1. 첫 번째(단색) 배경은 padding-box 영역에만 적용되어 안쪽을 덮음
      2. 두 번째(그라데이션) 배경은 border-box 영역까지 적용되어 테두리에만 그라데이션이 남게 됨 */
  }
`;
const TabContainer = styled.div`
  position: fixed;
  width: 100%;
  max-width: 1280px;
  top: calc(5% + 30px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
  pointer-events: none;

  &.visible {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
    pointer-events: auto;
    transition: opacity 0.3s ease, transform 0.3s ease;
  }

  &.hidden {
    opacity: 0;
    transform: translateX(-50%) translateY(-10px);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }
`;

const Header = () => {
  const [isTabVisible, setIsTabVisible] = useState(false);
  const hideTimeoutRef = useRef(null);

  const { isAuthenticated, userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("accessToken");
    navigate("/twinstar");
  };

  const handleMouseEnter = () => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
    setIsTabVisible(true);
  };
  const handleMouseLeave = () => {
    hideTimeoutRef.current = setTimeout(() => {
      setIsTabVisible(false);
      hideTimeoutRef.current = null;
    }, 100);
  };

  return (
    <HeaderArea>
      <div id="headerArea">
        <img
          src={tabBtn}
          id="header_tab_tabImg"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        />
        <HeaderLogo />
        <div id="header_loginOrMypage">
          {!isAuthenticated ? (
            <Link to="/twinstar/login" id="btn_login">
              LOGIN / SIGN-UP
            </Link>
          ) : (
            <div id="mypageLogout">
              <img
                id="profile"
                src={
                  userInfo?.profileImage
                    ? `${API_BASE_URL}${userInfo.profileImage}`
                    : defaultProfileImg
                }
                alt="Profile"
              />
              <Link to="/twinstar/mypage" id="btn_mypage">
                마이페이지
              </Link>
              |
              <span id="logout" onClick={handleLogout}>
                Logout
              </span>
            </div>
          )}
        </div>
      </div>
      <TabContainer
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={isTabVisible ? "visible" : "hidden"}
      >
        <HeaderTab />
      </TabContainer>
    </HeaderArea>
  );
};

export default Header;
