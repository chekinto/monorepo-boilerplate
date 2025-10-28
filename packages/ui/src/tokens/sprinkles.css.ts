import { createSprinkles, defineProperties } from "@vanilla-extract/sprinkles";
import {
  background,
  border,
  borderRadius,
  brand,
  button,
  drag_handle,
  icons,
  pagination,
  pill,
  separator,
  skeleton_shimmer,
  spacing,
  status,
  text,
  toast,
} from "./properties.css.ts";

const backgroundColors = {
  ...background,
  ...brand,
  ...button,
  ...drag_handle,
  ...icons,
  ...pagination,
  ...pill,
  ...separator,
  ...skeleton_shimmer,
  ...status,
  ...toast,
};

const borderProperties = defineProperties({
  conditions: {
    lightMode: {},
    darkMode: { "@media": "(prefers-color-scheme: dark)" },
  },
  defaultCondition: "lightMode",
  properties: {
    borderColor: border,
    borderTopColor: border,
    borderBottomColor: border,
    borderLeftColor: border,
    borderRightColor: border,
    borderRadius: borderRadius,
    borderTop: borderRadius,
    borderBottom: borderRadius,
    borderLeft: borderRadius,
    borderRight: borderRadius,
    borderWidth: ["0", "1px", "2px", "4px", "8px"],
    borderStyle: ["solid", "dashed", "dotted", "double", "none"],
  },
});

const colorProperties = defineProperties({
  conditions: {
    lightMode: {},
    darkMode: { "@media": "(prefers-color-scheme: dark)" },
  },
  defaultCondition: "lightMode",
  properties: {
    background: { ...backgroundColors },
    backgroundColor: { ...backgroundColors },
    color: { ...backgroundColors, ...text },
  },
});

const flexProperties = defineProperties({
  properties: {
    alignItems: ["stretch", "flex-start", "center", "flex-end"],
    display: ["none", "flex", "block", "inline"],
    flexDirection: ["row", "column"],
    gap: spacing,
    justifyContent: [
      "center",
      "flex-end",
      "flex-start",
      "space-around",
      "space-between",
      "space-evenly",
      "stretch",
    ],
  },
});

const svgProperties = defineProperties({
  properties: {
    height: spacing,
    width: spacing,
    fill: icons,
  },
});

const textProperties = defineProperties({
  properties: {
    textAlign: ["left", "right", "center"],
    textDecoration: ["none", "underline"],
    textTransform: ["lowercase", "uppercase", "capitalize"],
  },
});

const spacingProperties = defineProperties({
  properties: {
    marginTop: spacing,
    marginBottom: spacing,
    marginLeft: spacing,
    marginRight: spacing,
    paddingTop: spacing,
    paddingBottom: spacing,
    paddingLeft: spacing,
    paddingRight: spacing,
  },
  shorthands: {
    margin: ["marginTop", "marginBottom", "marginLeft", "marginRight"],
    marginX: ["marginLeft", "marginRight"],
    marginY: ["marginTop", "marginBottom"],
    padding: ["paddingTop", "paddingBottom", "paddingLeft", "paddingRight"],
    paddingX: ["paddingLeft", "paddingRight"],
    paddingY: ["paddingTop", "paddingBottom"],
  },
});

const fontWeight = {
  regular: "400",
  semiBold: "600",
};
// leading = LineHeight
// tracking = LetterSpacing

const typographyProperties = defineProperties({
  properties: {
    font: {
      title_display: {
        fontSize: 48,
        fontWeight: fontWeight.regular,
      },
      title_1: {
        fontSize: 32,
        fontWeight: fontWeight.regular,
      },
      title_1_meta: {
        fontSize: 32,
        fontWeight: fontWeight.semiBold,
      },
      title_2: {
        fontSize: 28,
        fontWeight: fontWeight.regular,
      },
      title_2_meta: {
        fontSize: 28,
        fontWeight: fontWeight.semiBold,
      },
      title_3: {
        fontSize: 24,
        fontWeight: fontWeight.regular,
      },
      title_4: {
        fontSize: 20,
        fontWeight: fontWeight.regular,
      },
      title_5: {
        fontSize: 18,
        fontWeight: fontWeight.regular,
      },
      title_5_meta: {
        fontSize: 18,
        fontWeight: fontWeight.semiBold,
      },
      title_6: {
        fontSize: 16,
        fontWeight: fontWeight.regular,
      },
      title_7: {
        fontSize: 14,
        fontWeight: fontWeight.regular,
      },
      font_body_large: {
        fontSize: 18,
        fontWeight: fontWeight.regular,
      },
      font_body_large_strong: {
        fontSize: 18,
        fontWeight: fontWeight.semiBold,
      },
      font_body_1: {
        fontSize: 16,
        fontWeight: fontWeight.regular,
      },
      font_body_1_strong: {
        fontSize: 16,
        fontWeight: fontWeight.semiBold,
      },
      font_body_2: {
        fontSize: 14,
        fontWeight: fontWeight.regular,
      },
      font_body_2_strong: {
        fontSize: 14,
        fontWeight: fontWeight.semiBold,
      },
      font_caption_1: {
        fontSize: 12,
        fontWeight: fontWeight.regular,
      },
      font_caption_1_strong: {
        fontSize: 12,
        fontWeight: fontWeight.semiBold,
      },
      font_caption_2: {
        fontSize: 11,
        fontWeight: fontWeight.regular,
      },
      font_caption_2_strong: {
        fontSize: 11,
        fontWeight: fontWeight.semiBold,
      },
      font_label: {
        fontSize: 32,
        fontWeight: fontWeight.semiBold,
      },
      font_label_small: {
        fontSize: 12,
        fontWeight: fontWeight.semiBold,
      },
    },
  },
});

export const sprinkles = createSprinkles(
  borderProperties,
  colorProperties,
  flexProperties,
  spacingProperties,
  svgProperties,
  textProperties,
  typographyProperties
);
