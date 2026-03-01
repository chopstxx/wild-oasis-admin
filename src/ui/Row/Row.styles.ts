import { css, type RuleSet } from "styled-components";

export type RowType = "horizontal" | "vertical";

export const rowVariations: Record<RowType, RuleSet> = {
  horizontal: css`
    justify-content: space-between;
    align-items: center;
  `,
  vertical: css`
    flex-direction: column;
    gap: 1.6rem;
  `,
};
