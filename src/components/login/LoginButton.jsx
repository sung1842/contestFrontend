import styled from "styled-components";

const Area = styled.div`
  width: 70%;
  height: 2.7rem;

  .loginButton {
    width: 100%;
    height: 100%;
    border-radius: 0.25rem;
    border-style: none;
    background: ${(props) => props.color || "black"}; /* color를 props로 받아서 설정 */
    color: #ffffff;
    text-align: center;
    font: 600 1rem "Yaldevi-Bold";
    transition: all 0.3s ease;
  }

  .loginButton:hover {
    cursor: pointer;

    /* ✨ hover 시 배경색 살짝 어두워지게 */
    background: ${(props) => {
      const color = props.color || "black";
      return color.includes("rgba") ? color : `${color}cc`; // cc는 약 80% 불투명도
    }};

    /* ✨ hover 시 그림자 강조 */
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-0.5px); /* 살짝 떠오르는 느낌 */
  }

  .loginButton:active {
    background: ${(props) => props.color || "black"};
  }
`;

const LoginButton = ({ value, color, onClick }) => {
  return (
    <Area color={color}>
      <input type="button" value={value} className="loginButton" onClick={onClick} />
    </Area>
  );
};

export default LoginButton;
