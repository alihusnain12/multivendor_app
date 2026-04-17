import { useNavigation } from "@react-navigation/native";
import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Colors } from "../utils/colors";
import fonts from "../utils/fontConstants";

export default function SplashScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  useEffect(() => {
    setTimeout(() => {
      navigation.navigate("Auth" as never);
    }, 3000);
  }, []);
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: Colors.buttonColor,
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      }}
    >
      <Text
        style={{ color: Colors.white, fontSize: 24, fontFamily: fonts.bold }}
      >
        GemStore
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({});
