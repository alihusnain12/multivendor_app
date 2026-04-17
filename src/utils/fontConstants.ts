// Font family constants for easy access
export const FONT_FAMILY = {
  REGULAR: "Montserrat-Regular",
  LIGHT: "Montserrat-Light",
  LIGHT_ITALIC: "Montserrat-LightItalic",
  THIN: "Montserrat-Thin",
  THIN_ITALIC: "Montserrat-ThinItalic",
  EXTRA_LIGHT: "Montserrat-ExtraLight",
  EXTRA_LIGHT_ITALIC: "Montserrat-ExtraLightItalic",
  MEDIUM: "Montserrat-Medium",
  MEDIUM_ITALIC: "Montserrat-MediumItalic",
  SEMI_BOLD: "Montserrat-SemiBold",
  SEMI_BOLD_ITALIC: "Montserrat-SemiBoldItalic",
  BOLD: "Montserrat-Bold",
  BOLD_ITALIC: "Montserrat-BoldItalic",
  EXTRA_BOLD: "Montserrat-ExtraBold",
  EXTRA_BOLD_ITALIC: "Montserrat-ExtraBoldItalic",
  BLACK: "Montserrat-Black",
  BLACK_ITALIC: "Montserrat-BlackItalic",
  ITALIC: "Montserrat-Italic",
} as const;

// Convenient font object for direct usage
export const fonts = {
  regular: FONT_FAMILY.REGULAR,
  medium: FONT_FAMILY.MEDIUM,
  bold: FONT_FAMILY.BOLD,
  light: FONT_FAMILY.LIGHT,
  lightItalic: FONT_FAMILY.LIGHT_ITALIC,
  thin: FONT_FAMILY.THIN,
  thinItalic: FONT_FAMILY.THIN_ITALIC,
  extraLight: FONT_FAMILY.EXTRA_LIGHT,
  extraLightItalic: FONT_FAMILY.EXTRA_LIGHT_ITALIC,
  mediumItalic: FONT_FAMILY.MEDIUM_ITALIC,
  semiBold: FONT_FAMILY.SEMI_BOLD,
  semiBoldItalic: FONT_FAMILY.SEMI_BOLD_ITALIC,
  boldItalic: FONT_FAMILY.BOLD_ITALIC,
  extraBold: FONT_FAMILY.EXTRA_BOLD,
  extraBoldItalic: FONT_FAMILY.EXTRA_BOLD_ITALIC,
  black: FONT_FAMILY.BLACK,
  blackItalic: FONT_FAMILY.BLACK_ITALIC,
  italic: FONT_FAMILY.ITALIC,
} as const;

export default fonts;
