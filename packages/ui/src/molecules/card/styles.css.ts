import { recipe } from "@vanilla-extract/recipes";
import { tokens as t } from "../../tokens/theme-contract.css";
export const card = recipe({
  variants: {
    type: {
      default: {
        borderColor: t.components.card.borderColor,
        borderRadius: t.components.card.borderRadius,
        borderStyle: t.components.card.borderStyle,
        borderWidth: t.components.card.borderWidth,
        padding: t.components.card.padding,
      },
    },
  },
});
