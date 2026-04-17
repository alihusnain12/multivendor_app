import React, { useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Image,
  TouchableOpacity,
} from "react-native";

import CustomText from "./CustomText";

import { Colors } from "../utils/colors";
import fonts from "../utils/fontConstants";

interface CustomButtonTypes {
  onPress?: () => void;
  title: string;
  disabled?: boolean;
  loading?: boolean;
  customStyle?: any;
  customText?: any;
  marginBottom?: number;
  marginTop?: number;
  backgroundColor?: string;
  color?: string;
  width?: string | number;
  height?: number;
  borderRadius?: number;
  justifyContent?:
    | "center"
    | "flex-start"
    | "flex-end"
    | "space-between"
    | "space-around"
    | "space-evenly";
  alignItems?: "center" | "flex-start" | "flex-end" | "stretch" | "baseline";
  flexDirection?: "row" | "column" | "row-reverse" | "column-reverse";
  alignSelf?: "auto" | "center" | "flex-start" | "flex-end" | "stretch";
  fontSize?: number;
  indicatorColor?: string;
  marginRight?: number;
  borderWidth?: number;
  borderColor?: string;
  fontFamily?: string;
  loadingSize?: "small" | "large";
  mainStyle?: any;
  icon?: any;
  icnWidth?: number;
  icnHeight?: number;
  marginHorizontal?: number;
  textAlign?: "auto" | "left" | "right" | "center" | "justify";
}

const CustomButton = ({
  onPress,
  title,
  disabled,
  loading,
  customStyle,
  customText,
  marginBottom,
  marginTop,
  backgroundColor,
  color,
  width = "100%",
  height = 52,
  borderRadius = 12,
  justifyContent = "center",
  alignItems = "center",
  flexDirection = "row",
  alignSelf = "center",
  fontSize,
  indicatorColor,
  marginRight,
  borderWidth,
  borderColor,
  fontFamily,
  loadingSize,
  mainStyle,
  icon,
  icnWidth,
  icnHeight,
  marginHorizontal,
  textAlign,
}: CustomButtonTypes) => {
  const [animation] = useState(new Animated.Value(1));

  const handlePressIn = () => {
    Animated.spring(animation, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(animation, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={[
        mainStyle,
        { transform: [{ scale: animation }], width, alignSelf },
      ]}
    >
      <TouchableOpacity
        disabled={loading || disabled}
        activeOpacity={0.6}
        style={[
          {
            backgroundColor: disabled
              ? Colors.authText
              : backgroundColor
                ? backgroundColor
                : Colors.buttonColor2,
            marginTop,
            marginBottom,
            width: "100%",
            height,
            borderRadius,
            flexDirection,
            alignItems,
            justifyContent,
            marginRight,
            marginHorizontal,
            borderWidth,
            borderColor,
            textAlign,
          },
          customStyle,
        ]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        {loading && (
          <ActivityIndicator
            size={loadingSize || 25}
            color={indicatorColor || Colors.white}
          />
        )}
        {icon && (
          <Image
            source={icon}
            style={{
              width: icnWidth || 20,
              height: icnHeight || 20,
              resizeMode: "contain",
              marginRight: 5,
            }}
          />
        )}

        {!loading && (
          <CustomText
            textStyle={customText}
            label={title}
            color={color || Colors.white}
            fontFamily={fontFamily || fonts.medium}
            fontSize={fontSize || 15}
            textTransform={"capitalize"}
            lineHeight={22}
            marginTop={-2}
          />
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

export default CustomButton;
