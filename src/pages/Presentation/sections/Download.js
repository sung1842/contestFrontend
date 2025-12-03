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

// Material Kit 2 React components
import MKBox from "components/MKBox";
import MKButton from "components/MKButton";
import MKTypography from "components/MKTypography";

// Images
import bgImage from "assets/images/jin_bg.jpg";

function Download() {
  return (
    <MKBox component="section" py={{ xs: 0, sm: 12 }}>
      <MKBox
        variant="gradient"
        bgColor="dark"
        position="relative"
        borderRadius="xl"
        sx={{ overflow: "hidden" }}
      >
        <MKBox
          component="img"
          src={bgImage}
          alt="pattern-lines"
          position="absolute"
          top={0}
          left={0}
          width="100%"
          zIndex={1}
          opacity={0.2}
        />
        <Container sx={{ position: "relative", zIndex: 2, py: 12 }}>
          <Grid container item xs={12} md={7} justifyContent="center" mx="auto" textAlign="center">
            <MKTypography variant="h3" color="white">
              개발 과정과 코드를 보고 싶으세요?
            </MKTypography>
            <MKTypography variant="h3" color="white" mb={1}>
              우리의 개발 여정을 깃허브에서 확인해보세요
            </MKTypography>
            <MKTypography variant="body2" color="white" mb={6}>
              모델 훈련, API 설계, 프론트엔드 구현 등 모든 개발 기록과 상세 코드를 깃허브에
              공개해두었습니다.
            </MKTypography>
            <MKButton
              variant="gradient"
              color="warning"
              size="large"
              component="a"
              href="https://github.com/sung1842/contestFrontend"
              sx={{ mb: 2 }}
            >
              깃허브 주소로 바로가기
            </MKButton>
          </Grid>
        </Container>
      </MKBox>
    </MKBox>
  );
}

export default Download;
