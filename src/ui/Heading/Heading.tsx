import styled from "styled-components";
import { headingVariants, type HeadingType } from "./Heading.styles";

export const Heading = styled.h1`
  ${(props) => headingVariants[props.as as HeadingType]}
  line-height: 1.4;
`;
