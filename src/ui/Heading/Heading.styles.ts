import { css, type RuleSet } from "styled-components";

export type HeadingType = "h1" | "h2" | "h3";

export const headingVariants: Record<HeadingType, RuleSet> = {
  h1: css`
    font-size: 3rem;
    font-weight: 600;
  `,
  h2: css`
    font-size: 2rem;
    font-weight: 600;
  `,
  h3: css`
    font-size: 2rem;
    font-weight: 500;
  `,
};
