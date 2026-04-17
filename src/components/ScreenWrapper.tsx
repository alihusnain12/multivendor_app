import { useIsFocused } from "@react-navigation/native";
import React from "react";
import {
  Dimensions,
  ImageStyle,
  Platform,
  RefreshControlProps,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Colors } from "../utils/colors";

const { width, height } = Dimensions.get("window");

const FocusAwareStatusBar = (props: any) => {
  const isFocused = useIsFocused();
  return isFocused ? <StatusBar {...props} /> : null;
};

interface ScreenWrapperProps {
  children: React.ReactNode;
  statusBarColor?: string;
  translucent?: boolean;
  scrollEnabled?: boolean;
  backgroundImage?: any;
  backgroundColor?: string;
  headerUnScrollable?: () => React.ReactNode;
  footerUnScrollable?: () => React.ReactNode;
  barStyle?: "default" | "light-content" | "dark-content";
  refreshControl?: React.ReactElement<RefreshControlProps> | undefined;
  paddingBottom?: number;
  nestedScrollEnabled?: boolean;
  paddingHorizontal?: number;
  paddingLeft?: number;
  paddingRight?: number;
  contentContainerStyle?: any;
}

const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  statusBarColor = Colors.bg,
  translucent = false,
  scrollEnabled = false,
  backgroundImage,
  backgroundColor = Colors.bg,
  headerUnScrollable,
  footerUnScrollable,
  barStyle = "dark-content",
  refreshControl,
  paddingBottom,
  nestedScrollEnabled,
  paddingHorizontal = 16,
  paddingLeft,
  paddingRight,
  contentContainerStyle,
}) => {
  const insets = useSafeAreaInsets();

  const horizontalPadding =
    paddingLeft || paddingRight
      ? {
          paddingLeft,
          paddingRight,
        }
      : {
          paddingHorizontal,
        };

  const topInset = insets.top;
  const bottomInset = paddingBottom ?? insets.bottom;

  const ContentWrapper = scrollEnabled ? KeyboardAwareScrollView : View;

  return (
    <View style={[styles.container, { backgroundColor: statusBarColor }]}>
      <FocusAwareStatusBar
        barStyle={barStyle}
        backgroundColor={translucent ? "transparent" : statusBarColor}
        translucent={translucent}
      />

      <View
        style={[
          styles.container,
          {
            paddingTop: topInset,
            backgroundColor,
          },
        ]}
      >
        {headerUnScrollable?.()}

        <ContentWrapper
          {...(scrollEnabled
            ? {
                enableOnAndroid: true,
                nestedScrollEnabled,
                refreshControl,
                keyboardShouldPersistTaps: "handled",
                showsVerticalScrollIndicator: false,
                extraScrollHeight: 150,
                contentInsetAdjustmentBehavior:
                  Platform.OS === "ios" ? "automatic" : undefined,
                contentContainerStyle: {
                  paddingBottom: bottomInset,
                  ...contentContainerStyle,
                },
              }
            : {})}
          style={[
            styles.container,
            {
              backgroundColor,
            },
            horizontalPadding,
          ]}
        >
          {children}
        </ContentWrapper>

        {footerUnScrollable?.()}
      </View>
    </View>
  );
};

export default ScreenWrapper;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backIcon: {
    width: 41,
    height: 41,
    margin: 16,
    tintColor: Colors.white,
  } as ImageStyle,
});
