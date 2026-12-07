import React, { useState, useEffect, useRef } from "react";
import styled, { keyframes } from "styled-components";
import CameraModal from "./CameraModal";
import axios from "axios";
import Button from "./components/Button";
import AnalysisResult from "./AnalysisResult";
import { API_BASE_URL } from "../../apiConfig";

const SERVER_URL = `${API_BASE_URL}/api/analyze/celebrity`;

const Area = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
  #pingPongVideo {
    width: 100%;
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    object-fit: cover;
    z-index: -1;
  }
  #title {
    width: 100%;
    height: auto;
    text-align: center;
    font-family: "Pretendard";
    font-size: 180%;
    font-weight: 600;
    color: white;
    text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.5);
  }
  #subTitle {
    line-height: 60px;
    text-align: center;
    font-family: "Pretendard";
    font-size: 90%;
    color: white;
    background: linear-gradient(0deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.3) 100%),
      rgba(0, 0, 0, 0.2);
    text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.5);
    padding: 0 30px;
    border-radius: 30px;
  }
  #button_wrapper {
    width: 30vw;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
  }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const LoadingOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  backdrop-filter: blur(5px);
`;

const LoadingSpinner = styled.div`
  border: 5px solid #e9ecef;
  border-top: 5px solid #8a2be2;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  animation: ${rotate} 1s linear infinite;
`;

const LoadingText = styled.p`
  margin-top: 25px;
  font-size: 20px;
  font-weight: 600;
  color: white;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
`;

const MessageBox = ({ message, type, onClose }) => {
  if (!message) return null;
  const bgColor =
    type === "error" ? "bg-red-600 hover:bg-red-700" : "bg-indigo-600 hover:bg-indigo-700";
  const title = type === "error" ? "오류 발생" : "알림";
  const titleColor = type === "error" ? "text-red-700" : "text-blue-700";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm p-6 transform transition-all">
        <h3 className={`text-xl font-bold mb-3 ${titleColor}`}>{title}</h3>
        <p className="mb-6 text-gray-700">{message}</p>
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className={`px-4 py-2 text-white font-semibold rounded-lg transition duration-150 ${bgColor}`}
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
};

const TwinStar = () => {
  const resultRef = useRef(null);
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("info");

  const showMessage = (msg, type = "info") => {
    setMessage(msg);
    setMessageType(type);
  };
  const closeMessage = () => setMessage(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const handleVideoEnded = () => {
      video.currentTime = 0;
      video.play();
    };
    video.addEventListener("ended", handleVideoEnded);
    return () => {
      video.removeEventListener("ended", handleVideoEnded);
    };
  }, []);

  useEffect(() => {
    if (!isLoading && analysisResult && resultRef.current) {
      setTimeout(() => {
        resultRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  }, [analysisResult, isLoading]);

  const processImageAnalysis = async (file) => {
    if (!file) return;

    setIsLoading(true);
    setAnalysisResult(null);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await axios.post(SERVER_URL, formData);
      setAnalysisResult(response.data);
    } catch (error) {
      console.error("분석 실패:", error);
      showMessage(`분석 실패: ${error.response?.data?.message || error.message}`, "error");
      setAnalysisResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
    setAnalysisResult(null);
  };

  const handleCloseModal = (capturedFile) => {
    setIsModalOpen(false);
    if (capturedFile) {
      processImageAnalysis(capturedFile);
    }
  };

  const handleUploadButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (event.target.value) event.target.value = null;

    if (!file || !file.type.startsWith("image/")) {
      console.error("이미지 파일이 선택되지 않았거나 형식이 올바르지 않습니다.");
      return;
    }
    processImageAnalysis(file);
  };

  return (
    <>
      <Area>
        <video id="pingPongVideo" ref={videoRef} width="100%" muted playsInline autoPlay>
          <source src="/bg_capture.mp4" type="video/mp4" />
        </video>

        <div id="title">AI가 찾아주는 나의 &apos;도플갱어&apos;</div>
        <div id="subTitle">
          사진을 업로드하면 AI가 당신의 얼굴 특징을 분석해 가장 유사한 연예인 매칭률을 알려드립니다.
        </div>
        <div id="button_wrapper">
          <Button text={"사진 촬영 하기"} onClick={handleOpenModal} disabled={isLoading} />
          <Button
            text={"사진 파일 업로드"}
            onClick={handleUploadButtonClick}
            disabled={isLoading}
          />
        </div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          style={{ display: "none" }}
          accept="image/*"
        />
      </Area>

      {isLoading && (
        <LoadingOverlay>
          <LoadingSpinner />
          <LoadingText>AI가 열심히 분석하고 있어요... 🤖</LoadingText>
        </LoadingOverlay>
      )}

      {!isLoading && analysisResult && <AnalysisResult result={analysisResult} ref={resultRef} />}

      <CameraModal isOpen={isModalOpen} onClose={handleCloseModal} />
      <MessageBox message={message} type={messageType} onClose={closeMessage} />
    </>
  );
};

export default TwinStar;
