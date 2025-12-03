import styled from "styled-components";

// 예쁜 버튼을 위한 스타일
const Button = styled.button`
  line-height: 20px;
  padding: 0 12px;
  background: ${(props) => props.color || "#81C784"};
  border: none;
  border-radius: 15px;
  font-size: 12px;
  text-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;

  // 호버 효과
  &:hover {
    background: ${(props) => (props.color ? lighten(props.color, 20) : "#66bb6a")};
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }

  // 포커스 효과
  &:focus {
    outline: none;
    box-shadow: 0 0 5px 2px rgba(0, 0, 0, 0.1);
  }
`;

// 색상 밝기 조정 (호버 시 밝게 만들기)
const lighten = (color, percent) => {
  const num = parseInt(color.slice(1), 16); // 16진수로 색상 변환
  const amt = Math.round(2.55 * percent); // 밝기 정도 계산
  const R = (num >> 16) + amt; // 빨간색
  const G = ((num >> 8) & 0x00ff) + amt; // 초록색
  const B = (num & 0x0000ff) + amt; // 파란색

  // 색상 값이 0~255 범위를 벗어나지 않도록 조정
  return `#${(
    0x1000000 +
    (R < 255 ? (R < 0 ? 0 : R) : 255) * 0x10000 +
    (G < 255 ? (G < 0 ? 0 : G) : 255) * 0x100 +
    (B < 255 ? (B < 0 ? 0 : B) : 255)
  )
    .toString(16)
    .slice(1)}`;
};

const NumberAuth = ({ text, color, onClick }) => {
  return (
    <Button color={color} onClick={onClick}>
      {text}
    </Button>
  );
};

export default NumberAuth;
