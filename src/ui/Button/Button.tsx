import styled from "styled-components";
import { sizes, variations, type Size, type Variation } from "./Button.styles";

interface ButtonProps {
  size?: Size;
  variation?: Variation;
}

export const Button = styled.button<ButtonProps>`
  border: none;
  border-radius: var(--border-radius-sm);
  box-shadow: var(--shadow-sm);
  ${(props) => sizes[props.size ?? "medium"]}
  ${(props) => variations[props.variation ?? "primary"]}
`;
