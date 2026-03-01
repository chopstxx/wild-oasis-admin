import styled from "styled-components";
import { rowVariations, type RowType } from "./Row.styles";

interface RowProps {
  type?: RowType;
}

export const Row = styled.div<RowProps>`
  display: flex;
  ${(props) => rowVariations[props.type ?? "vertical"]}
`;
