import { useFonts as useFontsHook } from "expo-font";

// Font source definitions
const fontSources: Record<string, any> = {
  // Montserrat Regular
  "Montserrat-Regular": require("./Montserrat-Regular.ttf"),

  // Montserrat Light
  "Montserrat-Light": require("./Montserrat-Light.ttf"),
  "Montserrat-LightItalic": require("./Montserrat-LightItalic.ttf"),

  // Montserrat Thin
  "Montserrat-Thin": require("./Montserrat-Thin.ttf"),
  "Montserrat-ThinItalic": require("./Montserrat-ThinItalic.ttf"),

  // Montserrat ExtraLight
  "Montserrat-ExtraLight": require("./Montserrat-ExtraLight.ttf"),
  "Montserrat-ExtraLightItalic": require("./Montserrat-ExtraLightItalic.ttf"),

  // Montserrat Medium
  "Montserrat-Medium": require("./Montserrat-Medium.ttf"),
  "Montserrat-MediumItalic": require("./Montserrat-MediumItalic.ttf"),

  // Montserrat SemiBold
  "Montserrat-SemiBold": require("./Montserrat-SemiBold.ttf"),
  "Montserrat-SemiBoldItalic": require("./Montserrat-SemiBoldItalic.ttf"),

  // Montserrat Bold
  "Montserrat-Bold": require("./Montserrat-Bold.ttf"),
  "Montserrat-BoldItalic": require("./Montserrat-BoldItalic.ttf"),

  // Montserrat ExtraBold
  "Montserrat-ExtraBold": require("./Montserrat-ExtraBold.ttf"),
  "Montserrat-ExtraBoldItalic": require("./Montserrat-ExtraBoldItalic.ttf"),

  // Montserrat Black
  "Montserrat-Black": require("./Montserrat-Black.ttf"),
  "Montserrat-BlackItalic": require("./Montserrat-BlackItalic.ttf"),

  // Montserrat Italic
  "Montserrat-Italic": require("./Montserrat-Italic.ttf"),
};

// Custom hook for loading fonts
export const useFonts = () => {
  return useFontsHook(fontSources);
};

// Re-export font constants from utils
export { FONT_FAMILY, fonts } from "@/src/utils/fontConstants";

// Default export
export default fontSources;
