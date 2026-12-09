import React from "react";
import styled from "styled-components";

import { COLORS } from "../../constants";

import Icon from "../Icon";
import VisuallyHidden from "../VisuallyHidden";

const IconInput = ({ label, icon, width = 250, size, ...delegated }) => {
  const iconSize = size === "small" ? 16 : 24;
  const iconThickness = size === "small" ? 1 : 2;
  const InputComponent = size === "small" ? SmallInput : LargeInput;

  return (
    <Wrapper
      style={{
        "--width": width + "px",
      }}
    >
      <VisuallyHidden>{label}</VisuallyHidden>
      <IconWrapper>
        <Icon id={icon} size={iconSize} strokeWidth={iconThickness} />
      </IconWrapper>
      <InputComponent {...delegated} />
    </Wrapper>
  );
};

const Wrapper = styled.label`
  display: block;
  position: relative;
  width: var(--width);
  color: ${COLORS.gray700};

  &:hover {
    color: ${COLORS.black};
  }
`;

const IconWrapper = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  margin-top: auto;
  margin-bottom: auto;
  height: fit-content;
`;

const BaseInput = styled.input`
  // Disable default styles
  appearance: none;
  border: none;

  font-family: "Roboto", sans-serif;
  font-weight: 700;
  color: inherit;
  background: transparent;
  width: 100%;
  outline-offset: 3px;

  &::placeholder {
    font-weight: 400;
    color: ${COLORS.gray500};
  }
`;

const SmallInput = styled(BaseInput)`
  font-size: ${14 / 16}rem;
  height: ${24 / 16}rem;
  padding-left: 24px;
  border-bottom: 1px solid ${COLORS.black};
`;

const LargeInput = styled(BaseInput)`
  font-size: ${21 / 16}rem;
  height: ${36 / 16}rem;
  padding-left: 36px;
  border-bottom: 2px solid ${COLORS.black};
`;

export default IconInput;
