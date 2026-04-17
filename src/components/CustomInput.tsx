import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Image, TextInput, TouchableOpacity, View } from "react-native";

import { Colors } from "../utils/colors";
import fonts from "../utils/fontConstants";
import CustomText from "./CustomText";

interface CustomInputTypes {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  placeholderTextColor?: string;
  secureTextEntry?: boolean;
  keyboardType?:
    | "default"
    | "email-address"
    | "numeric"
    | "phone-pad"
    | "number-pad"
    | "decimal-pad";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  autoCorrect?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  maxLength?: number;
  editable?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
  onSubmitEditing?: () => void;
  returnKeyType?: "done" | "go" | "next" | "search" | "send";
  customStyle?: any;
  containerStyle?: any;
  inputContainerStyle?: any;
  marginBottom?: number;
  marginTop?: number;
  marginHorizontal?: number;
  marginVertical?: number;
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  height?: number;
  width?: string | number;
  fontSize?: number;
  fontFamily?: string;
  color?: string;
  textAlign?: "auto" | "left" | "right" | "center" | "justify";
  textAlignVertical?: "auto" | "top" | "bottom" | "center";
  paddingHorizontal?: number;
  paddingVertical?: number;
  paddingLeft?: number;
  paddingRight?: number;
  paddingTop?: number;
  paddingBottom?: number;
  label?: string;
  labelColor?: string;
  labelFontSize?: number;
  labelFontFamily?: string;
  labelMarginBottom?: number;
  error?: string;
  errorColor?: string;
  errorFontSize?: number;
  leftIcon?: any;
  rightIcon?: any;
  iconWidth?: number;
  iconHeight?: number;
  leftIconPress?: () => void;
  rightIconPress?: () => void;
  showPasswordToggle?: boolean;
  defaultValue?: string;
  selectionColor?: string;
  cursorColor?: string;
}

const CustomInput = ({
  value,
  onChangeText,
  placeholder,
  placeholderTextColor = "#9E9E9E", // Subtle grey for placeholder
  secureTextEntry,
  keyboardType = "default",
  autoCapitalize = "none",
  autoCorrect = false,
  multiline = false,
  numberOfLines = 1,
  maxLength,
  editable = true,
  onFocus,
  onBlur,
  onSubmitEditing,
  returnKeyType = "done",
  customStyle,
  containerStyle,
  inputContainerStyle,
  marginBottom = 25, // Added default spacing between inputs
  marginTop,
  marginHorizontal,
  marginVertical,
  backgroundColor = "transparent", // Background should be transparent for underline style
  borderColor = "#E0E0E0", // Light grey for the bottom line
  borderWidth = 1,
  borderRadius = 0,
  height = 45,
  width = "100%",
  fontSize = 16,
  fontFamily = fonts.regular,
  color = "#000000",
  textAlign = "left",
  textAlignVertical = "center",
  paddingHorizontal = 0, // Removed for flush left look
  paddingVertical,
  paddingLeft = 0,
  paddingRight,
  paddingTop,
  paddingBottom = 8,
  label,
  labelColor = "#000000",
  labelFontSize = 16,
  labelFontFamily = fonts.regular,
  labelMarginBottom = 0,
  error,
  errorColor = "#FF0000",
  errorFontSize = 12,
  leftIcon,
  rightIcon,
  iconWidth = 20,
  iconHeight = 20,
  leftIconPress,
  rightIconPress,
  showPasswordToggle,
  defaultValue,
  selectionColor = "#000000",
  cursorColor = "#000000",
}: CustomInputTypes) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isSecure, setIsSecure] = useState(secureTextEntry || false);

  const handleFocus = () => {
    setIsFocused(true);
    onFocus?.();
  };

  const handleBlur = () => {
    setIsFocused(false);
    onBlur?.();
  };

  const togglePasswordVisibility = () => {
    setIsSecure(!isSecure);
  };

  const hasError = !!error;

  // Logic for the bottom border color
  const activeBorderColor = hasError
    ? "#FF0000"
    : isFocused
      ? "#000000" // Turns black when typing
      : borderColor;

  return (
    <View
      style={[
        {
          width,
          marginBottom,
          marginTop,
          marginHorizontal,
          marginVertical,
        },
        containerStyle,
      ]}
    >
      {label && (
        <CustomText
          label={label}
          color={labelColor}
          fontSize={labelFontSize}
          fontFamily={labelFontFamily}
          marginBottom={labelMarginBottom}
        />
      )}

      <View
        style={[
          {
            flexDirection: "row",
            alignItems: "center",
            backgroundColor,
            borderBottomColor: activeBorderColor, // Only bottom border
            borderBottomWidth: borderWidth,
            height: multiline ? undefined : height,
            width: "100%",
          },
          inputContainerStyle,
        ]}
      >
        {leftIcon && (
          <TouchableOpacity
            onPress={leftIconPress}
            disabled={!leftIconPress}
            style={{ paddingRight: 10 }}
            activeOpacity={leftIconPress ? 0.6 : 1}
          >
            <Image
              source={leftIcon}
              style={{
                width: iconWidth,
                height: iconHeight,
                resizeMode: "contain",
                tintColor: isFocused ? "#000000" : Colors.authText,
              }}
            />
          </TouchableOpacity>
        )}

        <TextInput
          value={value}
          defaultValue={defaultValue}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          secureTextEntry={showPasswordToggle ? isSecure : secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          multiline={multiline}
          numberOfLines={numberOfLines}
          maxLength={maxLength}
          editable={editable}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onSubmitEditing={onSubmitEditing}
          returnKeyType={returnKeyType}
          selectionColor={selectionColor}
          cursorColor={cursorColor}
          style={[
            {
              flex: 1,
              fontSize,
              fontFamily,
              color,
              textAlign,
              textAlignVertical,
              paddingHorizontal: 0,
              paddingVertical: 0,
              height: "100%",
            },
            customStyle,
          ]}
        />

        {showPasswordToggle && (
          <TouchableOpacity
            onPress={togglePasswordVisibility}
            style={{ paddingLeft: 10 }}
            activeOpacity={0.6}
          >
            <Ionicons
              name={isSecure ? "eye-off" : "eye"}
              size={iconWidth || 20}
              color="#000000"
            />
          </TouchableOpacity>
        )}

        {rightIcon && !showPasswordToggle && (
          <TouchableOpacity
            onPress={rightIconPress}
            disabled={!rightIconPress}
            style={{ paddingLeft: 10 }}
            activeOpacity={rightIconPress ? 0.6 : 1}
          >
            <Image
              source={rightIcon}
              style={{
                width: iconWidth,
                height: iconHeight,
                resizeMode: "contain",
                tintColor: isFocused ? "#000000" : Colors.authText,
              }}
            />
          </TouchableOpacity>
        )}
      </View>

      {error && (
        <CustomText
          label={error}
          color={errorColor}
          fontSize={errorFontSize}
          fontFamily={fonts.regular}
          marginTop={4}
        />
      )}
    </View>
  );
};

export default CustomInput;
