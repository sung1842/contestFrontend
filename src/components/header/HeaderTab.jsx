import { Link } from "react-router-dom";
import styled from "styled-components";

const HeaderTabArea = styled.div`
  padding-tpp: 7%;
  background-color: rgba(18, 18, 18, 0.8);
  #header_tab_container {
    display: flex;
    justify-content: space-around;
    align-items: center;
  }
  .header_tab_area {
    width: 25%;
    height: 200px;
    line-height: 300px;
    text-align: center;
    font-size: 95%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  .header_tab_area a {
    /* 1. 그라데이션 배경을 텍스트보다 훨씬 크게 설정 (빛이 지나갈 공간 확보) */
    background-size: 300% 100%;

    /* 2. 텍스트 모양으로 배경을 잘라냅니다. */
    -webkit-background-clip: text;
    background-clip: text;

    /* 3. 초기 텍스트 색상을 지정합니다. (예: 검은색) */
    color: white;
    /* 4. 그라데이션이 부드럽게 움직이도록 transition 효과를 추가합니다. */
    /* background-position과 color에 각각 다른 속도로 애니메이션 적용 */
    transition: background-position 0.8s ease-in-out, color 0.5s;
  }

  /* --- 각 탭에 맞는 그라데이션 배경 이미지 설정 --- */
  .header_tab_area a {
    /* 파랑(#0000ff) <-> 청록(#00f7ff) 그라데이션 */
    background-image: linear-gradient(90deg, #ff8c00, #ffd600, #ff8c00);
  }

  /* --- 마우스를 올렸을 때(hover) 애니메이션 실행 --- */
  .header_tab_area a:hover {
    /* 5. 초기 텍스트 색상을 투명하게 만들어 뒤의 그라데이션이 보이게 함 */
    color: transparent;

    /* 6. 그라데이션 배경을 오른쪽 끝으로 이동시켜 빛이 지나가는 효과를 만듦 */
    background-position: 100% 0;
  }
  .title_tabMenu {
    font-family: "Abril Fatface", serif;
    font-size: 30px;
  }
  .header_tab_subtitle {
    display: none;
  }
  .header_tab_subtitle a {
    font-family: "Pretendard";
    font-weight: 300;
    font-size: 15px;
  }
`;

const HeaderTab = ({ isAuthenticated }) => {
  const handleMouseOver = (n) => {
    document.getElementById("header_tab_area_" + n).style.lineHeight = "normal";
    document.getElementById("subMenu_" + n).style.display = "block";
  };

  const handleMouseLeave = (n) => {
    document.getElementById("header_tab_area_" + n).style.lineHeight = "300px";
    document.getElementById("subMenu_" + n).style.display = "none";
  };
  return (
    <HeaderTabArea>
      <div id="header_tab_container">
        <div
          className="header_tab_area"
          id="header_tab_area_1"
          onMouseOver={() => handleMouseOver(1)}
          onMouseLeave={() => handleMouseLeave(1)}
        >
          <Link to="/twinStar/capture" className="title_tabMenu">
            CAPTURE
          </Link>
          <ul className="header_tab_subtitle" id="subMenu_1">
            <li>
              <Link to="/twinStar/capture">capture</Link>
            </li>
            <li>
              <Link to="/twinStar/capture">mycapture</Link>
            </li>
          </ul>
        </div>
        <div
          className="header_tab_area"
          id="header_tab_area_2"
          onMouseOver={() => handleMouseOver(2)}
          onMouseLeave={() => handleMouseLeave(2)}
        >
          <Link to="/twinStar/fashionanalysis" className="title_tabMenu">
            FASHION
          </Link>
          <ul className="header_tab_subtitle" id="subMenu_2">
            <li>
              <Link to="/twinStar/fashionanalysis">analysis</Link>
            </li>
            <li>
              <Link to="/twinStar/fashionanalysis">record</Link>
            </li>
          </ul>
        </div>
        <div className="header_tab_area" id="header_tab_area_3">
          {!isAuthenticated ? (
            <Link to="/twinstar/cody" className="title_tabMenu">
              CODY
            </Link>
          ) : (
            <Link to="javascript:goLogin()" className="title_tabMenu">
              CODY
            </Link>
          )}
        </div>
      </div>
    </HeaderTabArea>
  );
};

export default HeaderTab;
