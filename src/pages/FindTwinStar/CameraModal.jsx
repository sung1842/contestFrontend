// CameraModal.jsx

import React from "react";
import styled from "styled-components";
// 💡 CameraCapture가 "./Camera/CameraCapture"에 있다고 가정하고 경로 수정
import CameraCapture from "./Camera/CameraCapture";

// 💡 1. Styled Components for Modal (이전과 동일)
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  width: 90%;
  max-width: 600px;
  max-height: 90%;
  overflow-y: auto;
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
`;

// 💡 2. CameraModal 컴포넌트
const CameraModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  // CameraCapture에서 촬영이 완료되어 모달을 닫을 때 호출
  const handleCloseModal = (result) => {
    onClose(result);
  };

  return (
    // 💡 배경 클릭 시 모달 닫기
    <ModalOverlay onClick={() => handleCloseModal(null)}>
      {/* 💡 컨텐츠 클릭 시 전파 방지 */}
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={() => handleCloseModal(null)}>&times;</CloseButton>
        <h3>닮은 연예인 찾기 - 웹캠 촬영</h3>
        {/* CameraCapture에 onClose 콜백 전달 */}
        <CameraCapture onClose={handleCloseModal} />
      </ModalContent>
    </ModalOverlay>
  );
};

export default CameraModal;
