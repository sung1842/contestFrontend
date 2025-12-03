import styled from "styled-components";

const Area = styled.img`
  width: ${(props) => props.width}; /* props로 전달된 width 사용 */
  height: ${(props) => props.height}; /* props로 전달된 height 사용 */
  border-radius: 100%;
  transition: all 0.3s ease; /* 부드러운 애니메이션 추가 */

  &:hover {
    transform: scale(1.1); /* 호버 시 크기 확대 */
    opacity: 0.8; /* 호버 시 투명도 줄이기 */
  }
`;

const LoginOption = ({ src, width, height }) => {
  return <Area src={src} width={width} height={height} />;
};

export default LoginOption;
