import React, { useState, useRef, useEffect } from "react";
import styled from "styled-components";
import { API_BASE_URL } from "../../../apiConfig";
import { useSelector, useDispatch } from "react-redux"; // useDispatch import
import axios from "axios"; // axios import
import { login } from "../../../store/authSlice"; // Redux login 액션 import

// --- (기존 아이콘 및 Styled Components는 변경 없이 그대로 사용됩니다) ---

const EditIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
  </svg>
);

const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  padding: 30px 40px;
  border-radius: 16px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 500px;
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #adb5bd;
  &:hover {
    color: #495057;
  }
`;

const ModalHeader = styled.h2`
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 30px 0;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 25px;
`;

const ProfileImageContainer = styled.div`
  position: relative;
  width: 120px;
  height: 120px;
  margin: 0 auto;
`;

const ProfileImage = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #f1f3f5;
`;

const ImageUploadButton = styled.button`
  position: absolute;
  bottom: 0;
  right: 0;
  background: #8a2be2;
  color: white;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid white;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: transform 0.2s;
  &:hover {
    transform: scale(1.1);
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #495057;
`;

const Input = styled.input`
  padding: 12px 15px;
  border: 1px solid #ced4da;
  border-radius: 8px;
  font-size: 16px;
  &:focus {
    outline: none;
    border-color: #8a2be2;
    box-shadow: 0 0 0 2px rgba(138, 43, 226, 0.2);
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
`;

const ActionButton = styled.button`
  padding: 10px 25px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.2s ease;
`;

const SaveButton = styled(ActionButton)`
  background-color: #8a2be2;
  color: white;
  border-color: #8a2be2;
  &:hover {
    background-color: #7b24cb;
  }
`;

const CancelButton = styled(ActionButton)`
  background-color: #f1f3f5;
  color: #495057;
  border-color: #dee2e6;
  &:hover {
    background-color: #e9ecef;
  }
`;

const EditProfileModal = ({ isOpen, onClose }) => {
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  // Form state
  const [imagePreview, setImagePreview] = useState("");
  const [profileImageFile, setProfileImageFile] = useState(null); // 실제 파일 객체 저장
  const [currentUserName, setCurrentUserName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    if (isOpen) {
      console.log("🔑 Redux userInfo on Modal Open:", userInfo);
      const imageUrl = userInfo?.profileImage
        ? `${API_BASE_URL}${userInfo.profileImage}`
        : "/path/to/default/image.png";
      setImagePreview(imageUrl);
      setCurrentUserName(userInfo?.userName || userInfo?.userId || "");
      setPhoneNumber(userInfo?.userPhoneNumber || "");
      setNewPassword("");
      setConfirmPassword("");
      setProfileImageFile(null);
    }
  }, [isOpen, userInfo]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
      setProfileImageFile(file); // 실제 파일 객체를 상태에 저장
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword && newPassword !== confirmPassword) {
      alert("새 비밀번호가 일치하지 않습니다.");
      return;
    }

    // --- ★★★ 실제 API 호출 로직 ★★★ ---
    const formData = new FormData();

    // 1. DTO 데이터를 JSON Blob으로 만들어 추가
    const userDto = {
      userName: currentUserName,
      userPhoneNumber: phoneNumber,
      userPassword: newPassword, // 비밀번호가 비어있으면 백엔드에서 무시
    };
    formData.append("userDto", new Blob([JSON.stringify(userDto)], { type: "application/json" }));

    // 2. 이미지 파일이 새로 선택된 경우에만 formData에 추가
    if (profileImageFile) {
      formData.append("profileImage", profileImageFile);
    }

    try {
      // 3. 백엔드 API 호출
      const token = localStorage.getItem("accessToken");
      const response = await axios.put(
        `${API_BASE_URL}/user/profile/update`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // 4. 성공 시, 서버로부터 받은 최신 정보로 Redux 상태를 업데이트
      dispatch(login(response.data));
      alert("정보가 성공적으로 수정되었습니다.");
      onClose(); // 모달 닫기
    } catch (error) {
      console.error("정보 수정 실패:", error);
      alert(`오류가 발생했습니다: ${error.response?.data?.message || error.message}`);
    }
  };

  if (!isOpen) return null;

  return (
    <ModalBackdrop onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>&times;</CloseButton>
        <ModalHeader>내 정보 수정</ModalHeader>

        <Form onSubmit={handleSubmit}>
          <ProfileImageContainer>
            <ProfileImage src={imagePreview} alt="Profile Preview" />
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={handleImageChange}
            />
            <ImageUploadButton type="button" onClick={() => fileInputRef.current.click()}>
              <EditIcon />
            </ImageUploadButton>
          </ProfileImageContainer>
          <FormGroup>
            <Label htmlFor="user-name">이름</Label>
            <Input
              id="user-name"
              type="text"
              value={currentUserName}
              onChange={(e) => setCurrentUserName(e.target.value)}
              placeholder="이름을 입력해주세요"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="phone">연락처</Label>
            <Input
              id="phone"
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="010-0000-0000"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="new-password">새 비밀번호</Label>
            <Input
              id="new-password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="변경할 경우에만 입력"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="confirm-password">새 비밀번호 확인</Label>
            <Input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="비밀번호를 다시 입력해주세요"
            />
          </FormGroup>

          <ButtonGroup>
            <CancelButton type="button" onClick={onClose}>
              취소
            </CancelButton>
            <SaveButton type="submit">저장하기</SaveButton>
          </ButtonGroup>
        </Form>
      </ModalContent>
    </ModalBackdrop>
  );
};

export default EditProfileModal;
