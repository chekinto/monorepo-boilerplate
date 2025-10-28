import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { sprinkles } from "../../tokens/sprinkles.css.ts";
import { tokens as t } from "../../tokens/theme-contract.css.ts";

const primaryButtonVariant = style([
  sprinkles({
    backgroundColor: "btn_primary",
    color: "btn_primary_text",
  }),
  {
    selectors: {
      "&[data-active]": {
        backgroundColor: t.button.primary_active,
        color: t.button.primary_text,
      },
      "&[data-autofocus]": {
        backgroundColor: t.button.primary_active,
        color: t.button.primary_text,
      },
      "&[data-disabled]": {
        backgroundColor: t.button.disabled,
        color: t.button.disabled_text,
      },
      "&[data-focus]": {
        backgroundColor: t.button.disabled,
        color: t.button.disabled_text,
      },
      "&[data-hover]": {
        backgroundColor: t.button.primary_active,
        color: t.button.secondary_active,
      },
    },
  },
]);

const secondaryButtonVariant = style([
  sprinkles({
    backgroundColor: "btn_secondary",
    color: "btn_secondary_text",
  }),
  {
    selectors: {
      "&[data-active]": {
        backgroundColor: t.button.secondary_active,
        color: t.button.secondary_text,
      },
      "&[data-autofocus]": {
        backgroundColor: t.button.primary_active,
      },
      "&[data-disabled]": {
        backgroundColor: t.button.disabled,
        color: t.button.disabled_text,
      },
      "&[data-focus]": {
        backgroundColor: t.button.disabled,
        color: t.button.disabled_text,
      },
      "&[data-hover]": {
        backgroundColor: t.button.primary_active,
        color: t.button.secondary_active,
      },
    },
  },
]);

export const button = recipe({
  // Add base styles here for all buttons
  base: {},
  variants: {
    rounded: {
      true: { borderRadius: 999 },
    },
    // This may need to change - discuss with Design Team
    // size: {
    //   sm: sprinkles({
    //     paddingX: "spacing_sm",
    //     paddingY: "spacing_xxs",
    //   }),
    //   md: sprinkles({
    //     paddingX: "spacing_md",
    //     paddingY: "spacing_xs",
    //   }),
    //   lg: sprinkles({
    //     paddingX: "spacing_lg",
    //     paddingY: "spacing_sm",
    //   }),
    // },
    variant: {
      primary: primaryButtonVariant,
      secondary: secondaryButtonVariant,
    },
  },
});
