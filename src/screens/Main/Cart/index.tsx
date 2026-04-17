import { Colors } from "@/src/utils/colors";
import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import CommonHeader from "../../../components/CommonHeader";

export default function Cart() {
  return (
    <SafeAreaView style={styles.container}>
      <CommonHeader title="Cart" />
      <View style={styles.content}>
        <Text>Cart Screen</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
