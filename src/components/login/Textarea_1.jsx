import React, { useEffect, useState } from "react";
import styled from "styled-components";

const Area = styled.div`
  width: 70%;
  .textarea_1_title {
    width: 6rem;
    line-height: 0.4rem;
    color: #00000091;
    font: 1000 0.75rem "Yaldevi-Bold";
  }
  margin-top: 20px;

  .in-txt {
    width: 100%;
    height: 2.05rem;
    padding: 0px;
    border: none;
    border-bottom: 0.1rem solid ${(props) => props.color || "black"};
    font-family: inherit;
    font-feature-settings: inherit;
    font-variation-settings: inherit;
    font-weight: inherit;
    letter-spacing: inherit;
    font-size: ${(props) => (props.$isPlaceholder ? "0.5rem" : "0.8rem")};
    color: #000000ff;
    transition: font-size 0.2s ease-in-out;
    background: none;
    -webkit-appearance: none;
    appearance: none;
  }

  .in-txt:focus {
    outline: none;
    background: none
    -webkit-appearance: none;
    appearance: none;
  }

  .in-txt::placeholder {
    font-size: 0.7rem;
    color: #afafaf;
  }
`;

const Textarea_1 = ({ title, text, name, color, change, value }) => {
  const [isPlaceholder, setIsPlaceholder] = useState(true);

  const handleChange = (e) => {
    setIsPlaceholder(e.target.value === ""); // 입력 값 유무에 따라 placeholder 상태 변경
    if (change) {
      change(e); // 부모에서 전달된 change 함수 호출
    }
  };

  useEffect(() => {
    if (value) {
      setIsPlaceholder(false);
    } else {
      setIsPlaceholder(true);
    }
  }, [value]);

  return (
    <Area $isPlaceholder={isPlaceholder} color={color}>
      <div className="textarea_1_title">{title}</div>
      <input
        type="text"
        name={name}
        className="in-txt"
        autoComplete="off"
        placeholder={text}
        value={value}
        onChange={handleChange} // handleChange로 이벤트 핸들링
      />
    </Area>
  );
};

export default Textarea_1;
