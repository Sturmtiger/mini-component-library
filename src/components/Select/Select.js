import React from "react";
import styled from "styled-components";

import { COLORS } from "../../constants";
import Icon from "../Icon";
import { getDisplayedValue } from "./Select.helpers";

const Select = ({ label, value, onChange, children }) => {
  const displayedValue = getDisplayedValue(value, children);

  return (
    <Wrapper>
      <SelectWrapper value={value} onChange={onChange}>
        {children}
      </SelectWrapper>
      <CustomSelect>
        <span>{displayedValue}</span>
      </CustomSelect>
      <ChevronDownIcon />
    </Wrapper>
  );
};

const ChevronDownIcon = () => (
  <ChevronDownIconWrapper>
    <Icon id="chevron-down" size={24} strokeWidth={2} />
  </ChevronDownIconWrapper>
);

const Wrapper = styled.div`
  position: relative;
  width: max-content;
  color: ${COLORS.gray700};
`;

const SelectWrapper = styled.select`
  opacity: 0;
  position: absolute;
  inset: 0;
`;

const CustomSelect = styled.div`
  width: max-content;
  padding: 12px 52px 12px 16px;
  background-color: ${COLORS.transparentGray15};
  border-radius: 8px;

  ${SelectWrapper}:hover + & {
    color: ${COLORS.black};
  }

  ${SelectWrapper}:focus + & {
    outline-style: auto;
  }
`;

const ChevronDownIconWrapper = styled.div`
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  margin-top: auto;
  margin-bottom: auto;
  margin-right: 10px;
  // Preserve the contained icon's height.
  // Otherwise, position props (top/bottom) will stratch the wrapper.
  height: min-content;

  ${SelectWrapper}:hover ~ & {
    color: ${COLORS.black};
  }
`;

export default Select;
