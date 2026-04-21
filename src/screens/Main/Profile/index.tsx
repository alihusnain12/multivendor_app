import ScreenWrapper from "@/src/components/ScreenWrapper";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Button, StyleSheet, Text } from "react-native";

export default function Profile() {
  const naviagtion = useNavigation();
  return (
    <ScreenWrapper>
      <Text>Profile</Text>
      <Button
        title="Logout"
        onPress={() => naviagtion.navigate("Auth" as never)}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({});
