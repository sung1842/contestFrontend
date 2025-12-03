/*
=========================================================
* Material Kit 2 React - v2.1.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-kit-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// @mui material components
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";

// Material Kit 2 React components
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";

// Material Kit 2 React examples
import DefaultFooter from "examples/Footers/DefaultFooter";

// Presentation page sections
import Counters from "pages/Presentation/sections/Counters";
import Information from "pages/Presentation/sections/Information";
import Testimonials from "pages/Presentation/sections/Testimonials";
import Download from "pages/Presentation/sections/Download";

// Routes
import footerRoutes from "footer.routes";
import { Link } from "react-router-dom";

//css
import styled from "styled-components";

// Images
import bgImage from "assets/images/bg_won.jpg";

const StyledLink = styled(Link)`
  font-family: "Pretendard";
  font-size: 2.5rem;
  font-weight: bold;
  color: #ff8c00;
  text-shadow: 2px 2px 5px rgba(255, 255, 255, 0.16);
  display: inline-block;
  text-decoration: none;
  position: relative;
  transition: transform 0.2s ease, color 0.2s ease;

  &:hover {
    transform: scale(1.01);
  }

  &:active {
    transform: scale(0.95);
  }

  /* 밑줄 효과 */
  &::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -4px; /* 글자 밑 간격 조정 */
    width: 100%;
    height: 3px;
    background: linear-gradient(45deg, #ff8c00, #ff4500); /* 노랑 → 주황 → 빨강 */
    text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.5);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
    border-radius: 2px;
  }

  &:hover::after {
    transform: scaleX(1); /* 밑줄이 왼쪽 → 오른쪽으로 나타남 */
  }
`;

function Presentation() {
  return (
    <>
      <MKBox
        minHeight="75vh"
        width="100%"
        height="auto"
        sx={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "top",
          display: "grid",
          placeItems: "center",
        }}
      >
        <Container>
          <Grid container item xs={12} lg={7} justifyContent="center" mx="auto">
            <StyledLink
              to="/twinStar/capture"
              id="header_logo"
              style={{
                fontFamily: "Pretendard",
                fontSize: "200%",
              }}
            >
              나와 닮은 연예인 찾아보기
            </StyledLink>
            <MKTypography
              variant="body1"
              color="white"
              textAlign="center"
              px={{ xs: 6, lg: 12 }}
              mt={1}
              sx={{ textShadow: "1px 1px 3px rgba(0,0,0,0.6)" }} // 그림자 추가
            >
              AI가 내 사진을 분석해 나와 닮은 연예인을 찾아주고, 그들의 트렌디한 코디를 참고해
              나만의 스타일을 완성해보세요!
            </MKTypography>
          </Grid>
        </Container>
      </MKBox>
      <Card
        sx={{
          p: 2,
          mx: { xs: 2, lg: 3 },
          mt: -8,
          mb: 4,
          backgroundColor: ({ palette: { white }, functions: { rgba } }) => rgba(white.main, 0.8),
          backdropFilter: "saturate(200%) blur(30px)",
          boxShadow: ({ boxShadows: { xxl } }) => xxl,
        }}
      >
        <Counters />
        <Information />
        <Testimonials />
        <Download />
      </Card>
      <MKBox pt={6} px={1} mt={6}>
        <DefaultFooter content={footerRoutes} />
      </MKBox>
    </>
  );
}

export default Presentation;
