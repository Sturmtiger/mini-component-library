/* eslint-disable no-unused-vars */
import React from "react";
import styled from "styled-components";

import { COLORS } from "../../constants";
import VisuallyHidden from "../VisuallyHidden";

let SIZES = {
  large: {
    height: "16px",
    padding: "4px",
    "border-radius": "8px",
  },
  medium: {
    height: "12px",
    padding: "0px",
    "border-radius": "4px",
  },
  small: {
    height: "8px",
    padding: "0px",
    "border-radius": "4px",
  },
};

const ProgressBar = ({ value, size }) => {
  let styles = SIZES[size];

  if (!styles) {
    throw new Error(`Unknown size provided ${size}`);
  }

  return (
    <BarContainer
      style={{
        "--padding": styles.padding,
        "--border-radius": styles["border-radius"],
      }}
      role="progressbar"
      aria-valuenow={value}
    >
      <BarWrapper>
        <Bar style={{ "--height": styles.height, "--width": value + "%" }}>
          <VisuallyHidden>{value}%</VisuallyHidden>
        </Bar>
      </BarWrapper>
    </BarContainer>
  );
};

const BarContainer = styled.div`
  background-color: ${COLORS.transparentGray15};
  border-radius: var(--border-radius);
  padding: var(--padding);
  box-shadow: inset 0px 2px 4px ${COLORS.transparentGray35};
`;

const Bar = styled.div`
  background-color: ${COLORS.primary};
  width: var(--width);
  height: var(--height);
`;

const BarWrapper = styled.div`
  border-radius: 4px;
  // Trim off the corners when the progress bar is 99+ %
  overflow: hidden;
`;

export default ProgressBar;
