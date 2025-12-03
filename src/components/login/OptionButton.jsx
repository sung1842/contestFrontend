import styled from "styled-components";

const Area = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  .ul-user-option {
    all: unset;
    color: #707070;
    text-align: center;
    font: 600 0.7rem "Yaldevi-Bold";
  }
  .ul-user-option:hover {
    cursor: pointer;
    color: ${(props) => props.color || "black"};
  }
`;

const OptionButton = ({ text, onClick, color }) => {
  return (
    <Area color={color}>
      <input type="button" value={text} className="ul-user-option" onClick={onClick} />
    </Area>
  );
};

export default OptionButton;
