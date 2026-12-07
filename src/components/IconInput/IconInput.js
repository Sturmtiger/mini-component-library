import React from "react";
import styled from "styled-components";

import { COLORS } from "../../constants";

import Icon from "../Icon";
import VisuallyHidden from "../VisuallyHidden";

const SIZES = {
  small: {
    iconSize: 16,
    iconWidth: 1,
    height: "24px",
    paddingLeft: "24px",
    borderWidth: "1px",
    fontSize: 14 / 16 + "rem",
  },
  large: {
    iconSize: 24,
    iconWidth: 2,
    height: "36px",
    paddingLeft: "36px",
    borderWidth: "2px",
    fontSize: 21 / 16 + "rem",
  },
};

const IconInput = ({ label, icon, width = 250, size, placeholder }) => {
  const styles = SIZES[size];

  return (
    <>
      <VisuallyHidden>
        <label for="icon-input">{label}</label>
      </VisuallyHidden>
      <Wrapper
        style={{
          "--height": styles.height,
          "--width": width + "px",
          "--border-width": styles.borderWidth,
          "--font-size": styles.fontSize,
        }}
      >
        <IconWrapper>
          <Icon
            id={icon}
            size={styles.iconSize}
            strokeWidth={styles.iconWidth}
          />
        </IconWrapper>
        <InputWrapper
          id="icon-input"
          style={{ "--padding-left": styles.paddingLeft }}
          placeholder={placeholder}
        />
      </Wrapper>
    </>
  );
};

const IconWrapper = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  margin-top: auto;
  margin-bottom: auto;
  height: fit-content;
  // The input underneath must be accessible
  pointer-events: none;
`;

const InputWrapper = styled.input`
  // Disable default styles
  appearance: none;
  border: none;
  outline: none;

  font-family: "Roboto", sans-serif;
  font-size: var(--font-size);
  font-weight: 700;
  color: inherit;
  background: transparent;
  width: 100%;
  height: 100%;
  padding-left: var(--padding-left);

  &::placeholder {
    font-weight: 400;
    color: ${COLORS.gray500};
  }
`;

const Wrapper = styled.div`
  position: relative;
  width: var(--width);
  height: var(--height);
  border-bottom: var(--border-width) solid ${COLORS.black};
  color: ${COLORS.gray700};

  &:has(${InputWrapper}:focus) {
    outline-offset: 3px;
    // Fallback option, in case "-webkit-focus-ring-color" is not supporsed by
    // the browser.
    outline: 1px dotted #212121;
    // Default outline.
    outline: auto 1px -webkit-focus-ring-color;
  }

  &:hover {
    color: ${COLORS.black};
  }
`;

export default IconInput;
