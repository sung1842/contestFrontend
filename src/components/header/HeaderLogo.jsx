import { Link } from "react-router-dom";
import styled from "styled-components";

const HeaderLogoArea = styled.div`
  a {
    text-decoration-line: none;
  }
  #header_logo {
    margin-bottom: 10px;
    font-family: "Pretendard";
    font-size: 20px !important;
    color: white;
    text-shadow: 2px 2px 2px gray;
    transition: all 0.4s ease-in-out;
  }
  #header_logo:hover {
    background: linear-gradient(45deg, #ffd600, #ff8c00, #ff4500); /* 노랑 → 주황 → 빨강 */
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.5);
    transform: scale(1.1); /* 살짝 커지는 효과 */
  }
`;
const HeaderLogo = () => {
  return (
    <HeaderLogoArea>
      <Link to="/twinstar/presentation" id="header_logo">
        TWINSTAR
      </Link>
    </HeaderLogoArea>
  );
};

export default HeaderLogo;
