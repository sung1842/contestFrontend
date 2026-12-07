import React, { useState } from "react";
import styled from "styled-components";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

// Placeholder images & Icons
import defaultProfileImg from "assets/images/icon_profile.png";
import iuSample from "assets/images/bg_first.gif";
import karinaSample from "assets/images/bg_first.gif";
import jennieSample from "assets/images/bg_first.gif";
import wonyoungSample from "assets/images/bg_first.gif";
// 분석 이력용 샘플 이미지 (경로 수정)
import analysisSample1 from "assets/images/bg2.jpg";
import analysisSample2 from "assets/images/bg2.jpg";
import EditProfileModal from "./componenets/EditProfileModal";
import { API_BASE_URL } from "../../apiConfig";

// --- Styled Components ---

const PageWrapper = styled.div`
  padding: calc(6vh + 60px) 40px 50px 40px;
  background: #f0f2f5;
  min-height: 100vh;
  @media (max-width: 768px) {
    padding: calc(6vh + 40px) 20px 40px 20px;
  }
`;

const ContentContainer = styled.div`
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;
`;

const PageHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 30px;
  h1 {
    font-size: 32px;
    font-weight: 700;
    margin: 0;
  }
  @media (max-width: 768px) {
    align-items: flex-start;
    margin-bottom: 20px;
  }
`;

const MainContent = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 30px;
  @media (max-width: 1024px) {
    flex-direction: column;
    align-items: center;
  }
`;

const LeftColumn = styled.div`
  flex: 1;
  max-width: 400px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 30px;
  position: sticky; /* 스크롤 시 좌측 컬럼 고정 */
  top: calc(6vh + 60px);

  @media (max-width: 1024px) {
    max-width: 700px;
    position: static; /* 세로 정렬 시 고정 해제 */
  }
`;

const RightColumn = styled.div`
  flex: 2;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 30px; /* 카드 사이 간격 추가 */
  @media (max-width: 1024px) {
    max-width: 700px;
  }
`;

const Card = styled.div`
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding: 30px;
  width: 100%;
`;

const UserInfoSection = styled(Card)`
  min-height: 280px;
  padding: 25px;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: white;
  background-image: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)),
    url(${(props) => props.bgImage});
  background-size: cover;
  background-position: center;
`;
const UserName = styled.h2`
  font-size: 28px;
  font-weight: 700;
  margin: 0;
  text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.5);
`;
const UserInfoDetail = styled.div`
  width: 100%;
  margin-bottom: 40px;
`;
const InfoItem = styled.div`
  margin-top: 15px;
`;
const InfoLabel = styled.p`
  font-size: 12px;
  margin: 0 0 4px 0;
  color: rgba(255, 255, 255, 0.8);
`;
const InfoValue = styled.p`
  font-size: 16px;
  font-weight: 500;
  margin: 0;
`;
const ButtonGroup = styled.div`
  position: absolute;
  bottom: 25px;
  right: 25px;
  display: flex;
  gap: 8px;
`;
const Button = styled.button`
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 600;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: rgba(255, 255, 255, 0.15);
  color: white;
  backdrop-filter: blur(5px);
  border: 1px solid rgba(255, 255, 255, 0.2);

  &:hover {
    background-color: rgba(255, 255, 255, 0.3);
  }
`;

const StyleAnalysisSection = styled(Card)``;
const KeywordContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 15px;
`;
const KeywordTag = styled.span`
  background-color: #e7f5ff;
  color: #1c7ed6;
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 15px;
  border-bottom: 2px solid #f1f3f5;
`;

const SectionTitle = styled.h3`
  font-size: 22px;
  font-weight: 600;
  margin: 0;
`;

const MatchListHeader = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
`;
const FilterButton = styled.button`
  background: none;
  border: none;
  color: #868e96;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  padding: 5px;
  &:hover,
  &.active {
    color: #4169e1;
    font-weight: 600;
  }
`;
const HistoryListContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
  margin-top: 20px; /* 제목과의 간격을 위해 상단 마진 추가 */
  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 400px) {
    grid-template-columns: repeat(1, 1fr);
  }
`;
const HistoryItemCard = styled.div`
  position: relative;
  width: 100%;
  padding-top: 125%;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  background-color: #eee;
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }
`;
const HistoryItemImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
  ${HistoryItemCard}:hover & {
    transform: scale(1.05);
  }
`;
const HistoryItemOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0) 60%);
`;
const HistoryItemTitle = styled.h4`
  position: absolute;
  bottom: 15px;
  left: 15px;
  right: 15px;
  margin: 0;
  color: white;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

// Mock data
const mockMatchHistory = [
  { id: 1, name: "아이유", title: "캠퍼스룩 스타일 분석", image: iuSample },
  { id: 2, name: "카리나", title: "시크한 블랙 & 화이트 코디", image: karinaSample },
  { id: 3, name: "제니", title: "힙한 스트릿 패션 트렌드", image: jennieSample },
  { id: 4, name: "장원영", title: "러블리한 공주님 스타일링 A to Z", image: wonyoungSample },
];

const mockAnalysisHistory = [
  { id: 1, title: "2025-10-11 분석 결과", image: analysisSample1 },
  { id: 2, title: "2025-09-28 분석 결과", image: analysisSample2 },
];

const MyPage = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const openEditModal = () => setIsEditModalOpen(true);
  const closeEditModal = () => setIsEditModalOpen(false);

  return (
    <>
      <PageWrapper>
        <ContentContainer>
          <PageHeader></PageHeader>

          <MainContent>
            <LeftColumn>
              <UserInfoSection
                bgImage={
                  userInfo?.profileImage
                    ? `${API_BASE_URL}${userInfo.profileImage}`
                    : defaultProfileImg
                }
              >
                <div>
                  <UserName>{userInfo?.userName || "사용자"}님</UserName>
                </div>
                <div>
                  <UserInfoDetail>
                    <InfoItem>
                      <InfoLabel>아이디</InfoLabel>
                      <InfoValue>{userInfo?.userId || "test_id"}</InfoValue>
                    </InfoItem>
                    <InfoItem>
                      <InfoLabel>연락처</InfoLabel>
                      <InfoValue>{userInfo?.userPhoneNumber || "010-0000-0000"}</InfoValue>
                    </InfoItem>
                  </UserInfoDetail>
                  <ButtonGroup>
                    <Button onClick={openEditModal}>정보 수정</Button>
                  </ButtonGroup>
                </div>
              </UserInfoSection>
              <StyleAnalysisSection>
                <SectionHeader>
                  <SectionTitle>AI 스타일 분석</SectionTitle>
                </SectionHeader>
                <KeywordContainer>
                  <KeywordTag>#캐주얼</KeywordTag>
                  <KeywordTag>#미니멀</KeywordTag>
                  <KeywordTag>#모던시크</KeywordTag>
                  <KeywordTag>#스트릿</KeywordTag>
                </KeywordContainer>
              </StyleAnalysisSection>
            </LeftColumn>

            <RightColumn>
              <Card>
                <SectionHeader>
                  <SectionTitle>매칭 목록</SectionTitle>
                  <MatchListHeader>
                    <FilterButton className="active">최신순</FilterButton>
                    <FilterButton>정확도순</FilterButton>
                  </MatchListHeader>
                </SectionHeader>
                <HistoryListContainer>
                  {mockMatchHistory.map((item) => (
                    <Link
                      to={`/mypage/match/${item.id}`}
                      key={item.id}
                      style={{ textDecoration: "none" }}
                    >
                      <HistoryItemCard>
                        <HistoryItemImage src={item.image} alt={item.name} />
                        <HistoryItemOverlay />
                        <HistoryItemTitle>{item.title}</HistoryItemTitle>
                      </HistoryItemCard>
                    </Link>
                  ))}
                </HistoryListContainer>
              </Card>

              <Card>
                <SectionHeader>
                  <SectionTitle>분석 이력</SectionTitle>
                </SectionHeader>
                <HistoryListContainer>
                  {mockAnalysisHistory.map((item) => (
                    <Link
                      to={`/analysis/history/${item.id}`}
                      key={item.id}
                      style={{ textDecoration: "none" }}
                    >
                      <HistoryItemCard>
                        <HistoryItemImage src={item.image} alt={item.title} />
                        <HistoryItemOverlay />
                        <HistoryItemTitle>{item.title}</HistoryItemTitle>
                      </HistoryItemCard>
                    </Link>
                  ))}
                </HistoryListContainer>
              </Card>
            </RightColumn>
          </MainContent>
        </ContentContainer>
      </PageWrapper>
      <EditProfileModal isOpen={isEditModalOpen} onClose={closeEditModal} />
    </>
  );
};

export default MyPage;
