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

// Material Kit 2 React examples
import RotatingCard from "examples/Cards/RotatingCard";
import RotatingCardFront from "examples/Cards/RotatingCard/RotatingCardFront";
import RotatingCardBack from "examples/Cards/RotatingCard/RotatingCardBack";
import DefaultInfoCard from "examples/Cards/InfoCards/DefaultInfoCard";
// Images
import bgFront from "assets/images/iu_bg_main.gif";
import bgBack from "assets/images/iu_bg_main.gif";

function Information() {
  return (
    <MKBox component="section" py={6} my={6}>
      <Container>
        <Grid container item xs={11} spacing={3} alignItems="center" sx={{ mx: "auto" }}>
          <Grid item xs={12} lg={4} sx={{ mx: "auto" }}>
            <RotatingCard>
              <RotatingCardFront
                image={bgFront}
                icon="touch_app"
                title={
                  <>
                    사진 속
                    <br />
                    패션템 찾아보기
                  </>
                }
                description="연예인 사진 속 패션템이 무엇인지 AI가 분석해서 알려드려요."
              />
              <RotatingCardBack
                image={bgBack}
                title="품절"
                description="품절되기 전에 해당 아이템을 찾아서 구해보세요!"
                action={{
                  type: "internal",
                  route: "/twinStar/fashionanalysis",
                  label: "아이템 찾기!",
                }}
              />
            </RotatingCard>
          </Grid>
          <Grid item xs={12} lg={7} sx={{ ml: "auto" }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <DefaultInfoCard
                  icon="content_copy"
                  title="여러 장의 사진도 한 번에 분석"
                  description="한 장이든 여러 장이든, AI가 자동으로 패션 아이템을 분석해드려요.
                    복잡한 과정 없이 클릭 한 번으로 결과를 확인하세요."
                  color="warning"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DefaultInfoCard
                  icon="flip_to_front"
                  title="고도화된 AI 모델로 정확하게 분석"
                  description="최신 딥러닝 기반 인공지능이
                    사진 속 패션 아이템을 정밀하게 식별하고 추천합니다."
                  color="warning"
                />
              </Grid>
            </Grid>
            <Grid container spacing={3} sx={{ mt: { xs: 0, md: 6 } }}>
              <Grid item xs={12} md={6}>
                <DefaultInfoCard
                  icon="price_change"
                  title="무료이면서도 빠른 분석 속도"
                  description="누구나 무료로 이용 가능하며,
                    단 몇 초 만에 분석 결과를 받아볼 수 있습니다."
                  color="warning"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DefaultInfoCard
                  icon="devices"
                  title="당신의 스타일을 데이터로 이해합니다"
                  description="단순한 분석을 넘어,
                    AI가 당신의 패션 취향을 이해하고 제안합니다."
                  color="warning"
                />
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </MKBox>
  );
}

export default Information;
