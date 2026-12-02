import styled from "styled-components";

import { COLORS } from "../../constants";
import Icon from "../Icon";
import { getDisplayedValue } from "./Select.helpers";

const Select = ({ label, value, onChange, children }) => {
  const displayedValue = getDisplayedValue(value, children);

  return (
    <Wrapper>
      <NativeSelect value={value} onChange={onChange}>
        {children}
      </NativeSelect>
      <CustomSelect>
        {displayedValue}
        <ChevronDownIcon />
      </CustomSelect>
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
  width: fit-content;
`;

const NativeSelect = styled.select`
  opacity: 0;
  position: absolute;
  inset: 0;
`;

const CustomSelect = styled.div`
  color: ${COLORS.gray700};
  background-color: ${COLORS.transparentGray15};
  font-size: ${16 / 16}rem;
  width: fit-content;
  padding: 12px 52px 12px 16px;
  border-radius: 8px;

  ${NativeSelect}:hover + & {
    color: ${COLORS.black};
  }

  ${NativeSelect}:focus + & {
    // Fallback option, in case "-webkit-focus-ring-color" is not supporsed by
    // the browser.
    outline: 1px dotted #212121;
    // Default outline.
    outline: auto 1px -webkit-focus-ring-color;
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

  // A neat alternative to using z-index. Disable pointer events instead
  // of tinkering with z-index to set the native select on top.
  pointer-events: none;
`;

export default Select;
