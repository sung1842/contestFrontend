import React, { useState, useRef } from "react";
import styled, { keyframes } from "styled-components";
import axios from "axios";
import { API_BASE_URL } from "../../apiConfig";

const UploadIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 16.5V3M12 3L16.5 7.5M12 3L7.5 7.5M4.5 12V19.5C4.5 20.3284 5.17157 21 6 21H18C18.8284 21 19.5 20.3284 19.5 19.5V12"
      stroke="#adb5bd"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// --- Styled Components ---
const PageWrapper = styled.div`
  padding: calc(6vh + 60px) 40px 50px 40px;
  background: #f0f2f5;
  min-height: 100vh;
`;
const ContentContainer = styled.div`
  max-width: 1024px;
  width: 100%;
  margin: 0 auto;
`;
const PageHeader = styled.div`
  margin-bottom: 30px;
  h1 {
    font-size: 32px;
    font-weight: 700;
    margin: 0;
  }
  p {
    font-size: 16px;
    color: #495057;
    margin-top: 8px;
  }
`;
const Card = styled.div`
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding: 40px;
  width: 100%;
`;
const UploadContainer = styled.div`
  border: 2px dashed #ced4da;
  border-radius: 12px;
  padding: 40px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: ${(props) => (props.isDragActive ? "#f1f3f5" : "#fff")};
  &:hover {
    border-color: #8a2be2;
    background-color: #f8f0ff;
  }
`;
const UploadText = styled.p`
  margin: 15px 0 0 0;
  font-size: 16px;
  color: #495057;
  font-weight: 500;
  span {
    color: #8a2be2;
    font-weight: 700;
  }
`;
const AnalyzeButton = styled.button`
  margin-top: 20px;
  padding: 12px 30px;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(45deg, #8a2be2, #4169e1);
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
  }
  &:disabled {
    background: #ced4da;
    cursor: not-allowed;
    box-shadow: none;
    transform: none;
  }
`;
const rotate = keyframes`from { transform: rotate(0deg); } to { transform: rotate(360deg); }`;
const LoadingSpinner = styled.div`
  border: 4px solid #f3f3f3;
  border-top: 4px solid #8a2be2;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: ${rotate} 1s linear infinite;
  margin: 40px auto;
`;
const ResultContainer = styled.div`
  display: flex;
  gap: 30px;
  margin-top: 30px;
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;
const ImagePreview = styled.div`
  flex: 1;
  img {
    width: 100%;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
`;
const ItemList = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;
const ItemCard = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f8f9fa;
  padding: 15px;
  border-radius: 10px;
  border: 1px solid #e9ecef;

  .item-name {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
  }

  .item-score {
    font-size: 14px;
    font-weight: 500;
    color: #8a2be2;
    background-color: #f3e8ff;
    padding: 4px 8px;
    border-radius: 6px;
  }
`;

const FashionAnalysisPage = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isDragActive, setIsDragActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = (file) => {
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setAnalysisResult(null);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setIsDragActive(true);
    else if (e.type === "dragleave") setIsDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) handleFileSelect(e.dataTransfer.files[0]);
  };

  const onUploadClick = () => fileInputRef.current.click();

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    setIsLoading(true);
    setAnalysisResult(null);

    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/fashion/analyze`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setAnalysisResult(response.data.products);
    } catch (error) {
      console.error("Analysis failed:", error);
      alert(`분석 중 오류가 발생했습니다: ${error.response?.data?.error || error.message}`);
      setAnalysisResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageWrapper>
      <ContentContainer>
        <PageHeader>
          <h1>AI Fashion Analyzer</h1>
          <p>연예인 사진을 업로드하여 착용한 패션 아이템을 분석해보세요.</p>
        </PageHeader>
        <Card>
          {!previewUrl ? (
            <div onDragEnter={handleDrag}>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={(e) => handleFileSelect(e.target.files[0])}
              />
              <UploadContainer
                onClick={onUploadClick}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                isDragActive={isDragActive}
              >
                <UploadIcon />
                <UploadText>
                  이곳에 이미지를 드래그하거나 <span>클릭하여 업로드</span>
                </UploadText>
              </UploadContainer>
            </div>
          ) : (
            <div>
              <ImagePreview>
                <img src={previewUrl} alt="Preview" />
              </ImagePreview>
              <div style={{ textAlign: "center" }}>
                <AnalyzeButton onClick={handleAnalyze} disabled={isLoading}>
                  {isLoading ? "분석 중..." : "패션 아이템 분석하기"}
                </AnalyzeButton>
              </div>
            </div>
          )}

          {isLoading && <LoadingSpinner />}

          {analysisResult && (
            <ResultContainer>
              <ItemList>
                <h3>분석 결과:</h3>
                {analysisResult.length > 0 ? (
                  analysisResult.map((product) => (
                    <ItemCard key={product.productId}>
                      <p className="item-name">{product.productName}</p>
                      <span className="item-score">{Math.round(product.score * 100)}% 일치</span>
                    </ItemCard>
                  ))
                ) : (
                  <p>카탈로그에서 일치하는 상품을 찾지 못했습니다.</p>
                )}
              </ItemList>
            </ResultContainer>
          )}
        </Card>
      </ContentContainer>
    </PageWrapper>
  );
};

export default FashionAnalysisPage;
