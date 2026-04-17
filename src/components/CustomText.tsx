import { Text, TouchableOpacity } from "react-native";

import fonts from "../utils/fontConstants";

interface customTextTypes {
  textStyle?: any;
  fontSize?: number;
  marginTop?: number;
  marginBottom?: number;
  marginRight?: number;
  marginLeft?: number;
  alignSelf?: any;
  fontFamily?: string;
  fontStyle?: "normal" | "italic";
  textTransform?: "none" | "capitalize" | "uppercase" | "lowercase";
  textAlign?: "auto" | "left" | "right" | "center" | "justify";
  label?: string;
  color?: string;
  fontWeight?:
    | "normal"
    | "bold"
    | "100"
    | "200"
    | "300"
    | "400"
    | "500"
    | "600"
    | "700"
    | "800"
    | "900";
  bottom?: number;
  width?: number | string;
  borderColor?: string;
  borderBottomWidth?: number;
  onPress?: () => void;
  marginVertical?: number;
  paddingBottom?: number;
  activeOpacity?: number;
  textDecorationLine?:
    | "none"
    | "underline"
    | "line-through"
    | "underline line-through";
  lineHeight?: number;
  containerStyle?: any;
  right?: number;
  left?: number;
  numberOfLines?: number;
  children?: any;
  disabled?: boolean;
  letterSpacing?: number;
  paddingTop?: number;
  paddingVertical?: number;
}
const CustomText = ({
  textStyle,
  fontSize,
  marginTop,
  marginBottom,
  marginRight,
  marginLeft,
  alignSelf,
  fontFamily,
  fontStyle,
  textTransform,
  textAlign,
  label,
  color,
  fontWeight,
  bottom,
  width,
  borderColor,
  borderBottomWidth,
  onPress,
  marginVertical,
  paddingBottom,
  activeOpacity,
  textDecorationLine,
  lineHeight,
  containerStyle,
  right,
  left,
  numberOfLines,
  children,
  disabled,
  letterSpacing,
  paddingTop,
  paddingVertical,
}: customTextTypes) => {
  return (
    <TouchableOpacity
      style={containerStyle}
      onPress={onPress}
      disabled={!onPress || disabled}
      activeOpacity={activeOpacity || 0.6}
    >
      <Text
        numberOfLines={numberOfLines}
        style={[
          {
            fontSize: fontSize || 14,
            color: color,
            marginTop: marginTop || 0,
            marginBottom: marginBottom || 0,
            marginLeft: marginLeft || 0,
            marginRight: marginRight || 0,
            fontFamily: fontFamily || fonts.regular,
            fontStyle: fontStyle,
            lineHeight: lineHeight,
            textAlign: textAlign,
            textTransform: textTransform,
            fontWeight: fontWeight,
            bottom: bottom,
            borderBottomWidth: borderBottomWidth,
            borderColor: borderColor,
            width: width,
            marginVertical: marginVertical,
            paddingBottom: paddingBottom,
            right: right,
            paddingTop: paddingTop,
            paddingVertical: paddingVertical,
            left: left,
            letterSpacing,
            textDecorationLine: textDecorationLine || "none",
            alignSelf: alignSelf,
          },
          textStyle,
        ]}
      >
        {label}
        {children}
      </Text>
    </TouchableOpacity>
  );
};

export default CustomText;
