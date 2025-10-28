import { globalStyle } from "@vanilla-extract/css";
/* Box sizing rules */
globalStyle("*,*::before, *::after", {
  boxSizing: "border-box",
  margin: 0,
  padding: 0,
});
/* Prevent font size inflation */
globalStyle("html", {
  fontSize: "16px",
  MozTextSizeAdjust: "none",
  textSizeAdjust: "none",
  WebkitTextSizeAdjust: "none",
});
/* Set core body defaults */
globalStyle("body", {
  minHeight: "100vh",
  lineHeight: 1.5,
});
/* Remove default margin in favour of better control in authored CSS */
globalStyle("body, h1, h2, h3, h4, p, figure, blockquote, dl, d", {
  marginBlockEnd: 0,
});
/* Make images easier to work with */
globalStyle("img, picture", {
  display: "block",
  maxWidth: "100%",
});
/* Inherit fonts for inputs and buttons */
globalStyle("input, button, textarea, select", {
  fontFamily: "inherit",
  fontSize: "inherit",
});
/* Remove list styles on ul, ol elements with a list role, which suggests default styling will be removed */
globalStyle('ul[role="list"], ol[role="list"]', {
  listStyle: "none",
});
