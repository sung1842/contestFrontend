import React, { forwardRef, useMemo, useState } from "react";
import styled, { createGlobalStyle } from "styled-components";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { Shirt, Palette, Sparkles, Tag, Search } from "lucide-react";
import axios from "axios";
import { API_BASE_URL } from "../../apiConfig";

// Chart.js 등록
ChartJS.register(ArcElement, Tooltip, Legend);

// --- Global Fonts ---
const GlobalStyle = createGlobalStyle`
  @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
  @import url('https://webfontworld.github.io/gmarket/GmarketSans.css');
`;

// --- Theme Constants ---
const SUNSET_GRADIENT = "linear-gradient(45deg, #ffd600, #ff8c00, #ff4500)";
const MAIN_COLOR = "#ff8c00";
const BG_COLOR = "#f0f2f5";

// --- Styled Components ---
const ResultWrapper = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: ${BG_COLOR};
  padding: 60px 20px;
  font-family: "Pretendard", sans-serif;
`;

const ResultCard = styled.div`
  background: #ffffff;
  border-radius: 24px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 1000px;
  padding: 50px;
  display: flex;
  flex-direction: column;
  gap: 60px;
`;

const Section = styled.div`
  position: relative;
`;

const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 25px 0;
  padding-bottom: 15px;
  border-bottom: 2px solid #e9ecef;
  display: flex;
  align-items: center;
  gap: 10px;
  color: #333;

  &::before {
    content: "";
    display: block;
    width: 6px;
    height: 24px;
    background: ${SUNSET_GRADIENT};
    border-radius: 3px;
  }
`;

const AnimalResult = styled.div`
  text-align: center;
  .animal-type {
    font-size: 36px;
    font-weight: 900;
    margin: 0;
    background: ${SUNSET_GRADIENT};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    display: inline-block;
  }
  .animal-desc {
    font-size: 16px;
    color: #495057;
    margin-top: 10px;
  }
`;

const CelebrityCard = styled.div`
  background: #fff;
  border: 1px solid #eee;
  border-radius: 20px;
  padding: 0;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);

  & + & {
    margin-top: 50px;
  }

  .header {
    margin-bottom: 20px;
    .name {
      font-size: 22px;
      font-weight: 700;
      color: #333;
      margin: 0;
    }
  }
`;

const PhotoList = styled.div`
  display: flex;
  gap: 15px;
  overflow-x: auto;
  padding-bottom: 15px;

  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: #ffd600;
    border-radius: 3px;
  }
`;

const Photo = styled.img`
  width: 130px;
  height: 170px;
  object-fit: cover;
  border-radius: 12px;
  flex-shrink: 0;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`;

const InsightContainer = styled.div`
  background-color: #fffbf0;
  border-radius: 20px;
  padding: 30px;
  margin-top: 25px;
  border: 1px solid #ffecd2;
  border-left: 5px solid ${MAIN_COLOR};
`;

const InsightTitle = styled.h4`
  font-size: 18px;
  margin: 0 0 25px 0;
  color: #d35400;
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 30px;

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const ChartBox = styled.div`
  background: white;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.03);
  display: flex;
  flex-direction: column;
  align-items: center;

  h5 {
    font-size: 16px;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 6px;
    color: #555;
    font-weight: 600;
  }

  .chart-wrapper {
    position: relative;
    width: 100%;
    max-width: 260px;
    aspect-ratio: 1/1;
    padding: 10px;
  }
`;

const PaletteBox = styled.div`
  background: white;
  padding: 25px;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.03);

  h5 {
    font-size: 16px;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 6px;
    color: #555;
    font-weight: 600;
  }
`;

const ColorRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  padding: 10px;
  background: #fafafa;
  border-radius: 10px;
  border: 1px solid #eee;

  .color-info {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .color-circle {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 2px solid #fff;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  }

  span {
    font-size: 14px;
    color: #444;
    font-weight: 500;
  }

  .ratio {
    font-weight: 700;
    color: ${MAIN_COLOR};
    font-size: 14px;
  }
`;

const ItemGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 25px;
`;

const ItemBadge = styled.div`
  background: white;
  border: 1px solid #ff8c00;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  color: #ff4500;
  display: flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 2px 5px rgba(255, 140, 0, 0.1);
`;

const RecommendationText = styled.div`
  font-size: 18px;
  font-weight: 500;
  background: ${SUNSET_GRADIENT};
  padding: 3px;
  border-radius: 16px;
  text-align: center;
  margin-bottom: 30px;

  .inner {
    background: white;
    padding: 25px;
    border-radius: 14px;
    color: #333;
  }

  strong {
    background: ${SUNSET_GRADIENT};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: 800;
    font-size: 20px;
  }
`;

const SelectionArea = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 30px;
`;

const SelectButton = styled.button`
  padding: 15px 25px;
  border-radius: 16px;
  border: 2px solid ${(props) => (props.$isSelected ? "#ff8c00" : "#eee")};
  background: ${(props) => (props.$isSelected ? "#fffbf0" : "#fff")};
  color: ${(props) => (props.$isSelected ? "#ff8c00" : "#555")};
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: ${(props) => (props.$isSelected ? "0 4px 12px rgba(255,140,0,0.2)" : "none")};
  transition: all 0.2s ease;

  &:hover {
    border-color: #ff8c00;
    color: #ff8c00;
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const LoadingBox = styled.div`
  text-align: center;
  padding: 40px;
  color: #888;
  font-size: 16px;
  background: #f9f9f9;
  border-radius: 16px;
  animation: fadeIn 0.5s;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

const RecommendedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 25px;
  margin-top: 20px;
`;

const RecommendedItemCard = styled.div`
  border: 1px solid #e9ecef;
  border-radius: 16px;
  overflow: hidden;
  transition: all 0.3s ease;
  background: #fff;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
    border-color: ${MAIN_COLOR};
  }

  .icon-area {
    height: 140px;
    background: #fffbf0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ff8c00;
  }

  .info {
    padding: 20px;
    text-align: center;
  }
  .name {
    font-weight: 700;
    margin: 0 0 10px 0;
    color: #222;
    font-size: 17px;
  }
  .desc {
    font-size: 13px;
    color: #666;
    margin-bottom: 15px;
    line-height: 1.4;
    min-height: 36px;
  }
  .link {
    display: inline-block;
    width: 100%;
    padding: 12px 0;
    background: ${SUNSET_GRADIENT};
    color: white;
    text-decoration: none;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 600;
    transition: opacity 0.2s;
    &:hover {
      opacity: 0.9;
    }
  }
`;

// --- Helper Functions ---

const findDataDeep = (obj, keywords) => {
  if (!obj || typeof obj !== "object") return null;

  const foundKey = Object.keys(obj).find((key) =>
    keywords.some((k) => key.toLowerCase().includes(k))
  );

  if (foundKey && Array.isArray(obj[foundKey])) {
    return obj[foundKey];
  }

  if (foundKey && typeof obj[foundKey] === "object") {
    const values = Object.values(obj[foundKey]);
    const isDataMap = values.every((v) => typeof v === "number" || typeof v === "string");
    if (isDataMap) return obj[foundKey];
    return findDataDeep(obj[foundKey], keywords);
  }

  for (const key in obj) {
    if (obj[key] && typeof obj[key] === "object") {
      const result = findDataDeep(obj[key], keywords);
      if (result) return result;
    }
  }

  return null;
};

const normalizeValue = (val) => {
  if (val === undefined || val === null) return 0;
  let num = val;
  if (typeof val === "string") {
    num = parseFloat(val.replace("%", ""));
  }
  if (num > 0 && num <= 1) {
    return Math.round(num * 100);
  }
  return num;
};

const findValueKey = (item) => {
  const keys = ["percentage", "percent", "proportion", "ratio", "share"];
  for (const key of keys) {
    if (item[key] !== undefined) return item[key];
  }
  return 0;
};

// --- Main Component ---

const AnalysisResult = forwardRef(({ result }, ref) => {
  const [selectedCeleb, setSelectedCeleb] = useState(null);
  const [recommendationData, setRecommendationData] = useState(null);
  const [isRecommending, setIsRecommending] = useState(false);

  if (!result) return null;

  const { animalType, animalDescription, celebrities = [], gemini_fashion_analysis = [] } = result;

  const celebrityArray = useMemo(() => {
    const grouped = celebrities.reduce((acc, celeb) => {
      if (!acc[celeb.name]) {
        acc[celeb.name] = { name: celeb.name, photos: [] };
      }
      acc[celeb.name].photos.push(celeb.photo_data);
      return acc;
    }, {});
    return Object.values(grouped);
  }, [celebrities]);

  const handleCelebClick = async (celebName) => {
    if (isRecommending) return;

    setSelectedCeleb(celebName);
    setIsRecommending(true);
    setRecommendationData(null);

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/analyze/recommend-items`,
        { name: celebName }
      );

      let data = response.data;
      if (typeof data === "string") {
        const cleanJson = data
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();
        data = JSON.parse(cleanJson);
      }
      setRecommendationData(data);
    } catch (error) {
      console.error("추천 실패:", error);
      alert("추천 정보를 가져오는 데 실패했습니다.");
    } finally {
      setIsRecommending(false);
    }
  };

  const normalizeAnalysisData = (rawJson) => {
    if (!rawJson) return null;

    try {
      const cleanJson = rawJson
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();
      let data = JSON.parse(cleanJson);

      const knownWrappers = [
        "style_analysis",
        "fashion_analysis",
        "recent_fashion_analysis",
        "analysis_result",
        "result",
      ];
      for (const wrapper of knownWrappers) {
        if (data[wrapper]) {
          data = data[wrapper];
          break;
        }
      }

      const styles = findDataDeep(data, ["style", "category", "스타일"]) || [];
      const colors = findDataDeep(data, ["color", "palette", "색상"]) || [];
      const items = findDataDeep(data, ["item", "distinctive", "아이템"]) || [];

      const styleLabels = [];
      const styleValues = [];

      if (Array.isArray(styles)) {
        styles.forEach((item) => {
          const name = item.category || item.style || item.name || "Unknown";
          const val = normalizeValue(findValueKey(item));
          styleLabels.push(name);
          styleValues.push(val);
        });
      } else if (typeof styles === "object") {
        Object.entries(styles).forEach(([key, val]) => {
          styleLabels.push(key);
          styleValues.push(normalizeValue(val));
        });
      }

      const normalizedColors = [];
      if (Array.isArray(colors)) {
        colors.forEach((item) => {
          const name = item.color || item.name || item.hex || item.color_group || "Unknown";
          const val = normalizeValue(findValueKey(item));
          normalizedColors.push({ name, ratio: val + "%" });
        });
      } else if (typeof colors === "object") {
        Object.entries(colors).forEach(([key, val]) => {
          normalizedColors.push({
            name: key,
            ratio: normalizeValue(val) + "%",
          });
        });
      }

      let normalizedItems = [];
      if (Array.isArray(items)) {
        normalizedItems = items.map((it) => {
          if (typeof it === "string") return it;
          if (typeof it === "object" && it !== null) {
            return it.item || it.name || it.value || "Unknown Item";
          }
          return String(it);
        });
      }

      return {
        chartData: {
          labels: styleLabels,
          datasets: [
            {
              data: styleValues,
              backgroundColor: ["#ff4500", "#ff8c00", "#ffa500", "#ffd600", "#ffe4b5"],
              hoverOffset: 10,
              borderWidth: 0,
            },
          ],
        },
        colorPalette: normalizedColors,
        keyItems: normalizedItems,
      };
    } catch (e) {
      console.error("Parsing Logic Error:", e);
      return null;
    }
  };

  const getColorCode = (colorName) => {
    const lower = colorName ? colorName.toLowerCase() : "";
    if (lower.includes("블랙") || lower.includes("black") || lower.includes("검정")) {
      return "#1a1a1a";
    }
    if (lower.includes("화이트") || lower.includes("white") || lower.includes("흰색")) {
      return "#f8f9fa";
    }
    if (lower.includes("그레이") || lower.includes("grey") || lower.includes("회색")) {
      return "#808080";
    }
    if (lower.includes("차콜") || lower.includes("charcoal")) {
      return "#36454f";
    }
    if (lower.includes("네이비") || lower.includes("navy") || lower.includes("남색")) {
      return "#000080";
    }
    if (lower.includes("베이지") || lower.includes("beige")) {
      return "#F5F5DC";
    }
    if (lower.includes("브라운") || lower.includes("brown") || lower.includes("갈색")) {
      return "#8B4513";
    }
    if (lower.includes("카멜") || lower.includes("camel")) {
      return "#c19a6b";
    }
    if (lower.includes("블루") || lower.includes("blue") || lower.includes("파랑")) {
      return "#4169E1";
    }
    if (lower.includes("스카이") || lower.includes("sky")) {
      return "#87CEEB";
    }
    if (lower.includes("데님") || lower.includes("denim")) {
      return "#1560bd";
    }
    if (lower.includes("레드") || lower.includes("red") || lower.includes("빨강")) {
      return "#FF0000";
    }
    if (lower.includes("그린") || lower.includes("green") || lower.includes("녹색")) {
      return "#008000";
    }
    if (lower.includes("카키") || lower.includes("khaki")) {
      return "#F0E68C";
    }
    return "#e0e0e0";
  };

  return (
    <>
      <GlobalStyle />
      <ResultWrapper ref={ref}>
        <ResultCard>
          <Section>
            <SectionTitle>AI 얼굴상 분석 결과</SectionTitle>
            <AnimalResult>
              <p className="animal-type">당신은 &quot;{animalType}상&quot; 입니다!</p>
              <p className="animal-desc">{animalDescription}</p>
            </AnimalResult>
          </Section>

          <Section>
            <SectionTitle>닮은꼴 연예인 & 스타일</SectionTitle>
            {celebrityArray.map((celeb) => {
              const analysisDataRaw = gemini_fashion_analysis.find(
                (item) => item.name === celeb.name
              );
              const insightData = analysisDataRaw
                ? normalizeAnalysisData(analysisDataRaw.style_analysis)
                : null;

              return (
                <CelebrityCard key={celeb.name}>
                  <div className="header">
                    <p className="name">
                      {celeb.name} <span>Style Insight</span>
                    </p>
                  </div>
                  <PhotoList>
                    {(celeb.photos || []).map((photoDataUrl, index) => (
                      <Photo key={index} src={photoDataUrl} alt={`${celeb.name} ${index}`} />
                    ))}
                  </PhotoList>

                  {insightData ? (
                    <InsightContainer>
                      <InsightTitle>
                        <Sparkles size={20} /> {celeb.name}의 패션 포인트
                      </InsightTitle>

                      <DashboardGrid>
                        <ChartBox>
                          <h5>
                            <Shirt size={18} /> 스타일 선호도
                          </h5>
                          <div className="chart-wrapper">
                            {insightData.chartData.labels.length > 0 ? (
                              <Doughnut
                                data={insightData.chartData}
                                options={{
                                  responsive: true,
                                  plugins: { legend: { display: false } },
                                  cutout: "70%",
                                  maintainAspectRatio: false,
                                  layout: {
                                    padding: 20,
                                  },
                                }}
                              />
                            ) : (
                              <p>데이터 없음</p>
                            )}
                          </div>
                        </ChartBox>

                        <PaletteBox>
                          <h5>
                            <Palette size={18} /> 핵심 컬러 팔레트
                          </h5>
                          <div>
                            {insightData.colorPalette.map((item, idx) => (
                              <ColorRow key={idx}>
                                <div className="color-info">
                                  <div
                                    className="color-circle"
                                    style={{
                                      backgroundColor: getColorCode(item.name),
                                    }}
                                  ></div>
                                  <span>{item.name}</span>
                                </div>
                                <span className="ratio">{item.ratio}</span>
                              </ColorRow>
                            ))}
                          </div>
                        </PaletteBox>
                      </DashboardGrid>

                      <ItemGrid>
                        {insightData.keyItems.map((item, idx) => (
                          <ItemBadge key={idx}>
                            <Tag size={14} />
                            {item}
                          </ItemBadge>
                        ))}
                      </ItemGrid>
                    </InsightContainer>
                  ) : (
                    <div
                      style={{
                        marginTop: "20px",
                        color: "#888",
                        textAlign: "center",
                        padding: "20px",
                        background: "#f9f9f9",
                        borderRadius: "10px",
                      }}
                    >
                      데이터를 불러오는 중이거나 분석 결과가 없습니다.
                    </div>
                  )}
                </CelebrityCard>
              );
            })}
          </Section>

          <Section>
            <SectionTitle>심층 스타일 분석 & 아이템 추천</SectionTitle>
            <RecommendationText>
              <div className="inner">
                궁금한 연예인을 선택하면
                <br />
                <strong>&quot;최신 패션 트렌드 아이템&quot;</strong>을 찾아드립니다!
              </div>
            </RecommendationText>

            <SelectionArea>
              {celebrityArray.map((celeb) => (
                <SelectButton
                  key={celeb.name}
                  onClick={() => handleCelebClick(celeb.name)}
                  $isSelected={selectedCeleb === celeb.name}
                  disabled={isRecommending}
                >
                  {celeb.name} 분석하기 {selectedCeleb === celeb.name && "✨"}
                </SelectButton>
              ))}
            </SelectionArea>

            {isRecommending && (
              <LoadingBox>
                <Search className="animate-bounce mb-2 mx-auto" size={30} color={MAIN_COLOR} />
                <p>{selectedCeleb}님의 2024-2025 패션 데이터를 수집하고 있습니다... 📡</p>
              </LoadingBox>
            )}

            {recommendationData && !isRecommending && (
              <div style={{ animation: "fadeIn 0.5s ease-in" }}>
                <h4
                  style={{
                    textAlign: "center",
                    marginBottom: "30px",
                    fontSize: "20px",
                    fontWeight: "700",
                    color: "#333",
                  }}
                >
                  ✨ {selectedCeleb}님의{""}
                  <span style={{ color: MAIN_COLOR }}>Must-Have Items</span>
                </h4>
                <RecommendedGrid>
                  {recommendationData.map((item, idx) => (
                    <RecommendedItemCard key={idx}>
                      <div className="icon-area">
                        <Shirt size={40} />
                      </div>
                      <div className="info">
                        <p className="name">{item.item}</p>
                        <p className="desc">{item.desc}</p>
                        <a
                          href={`https://search.shopping.naver.com/search/all?query=${encodeURIComponent(
                            item.keyword
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link"
                        >
                          쇼핑 검색 결과 보기
                        </a>
                      </div>
                    </RecommendedItemCard>
                  ))}
                </RecommendedGrid>
              </div>
            )}
          </Section>
        </ResultCard>
      </ResultWrapper>
    </>
  );
});

AnalysisResult.displayName = "AnalysisResult";

export default AnalysisResult;
