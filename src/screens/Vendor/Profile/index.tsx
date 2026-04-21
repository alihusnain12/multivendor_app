import CustomButton from "@/src/components/CustomButton";
import CustomText from "@/src/components/CustomText";
import ScreenWrapper from "@/src/components/ScreenWrapper";
import { useAuth } from "@/src/hooks/useAuth";
import React from "react";
import { StyleSheet, View } from "react-native";

export default function Profile() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <CustomText
          label="Profile"
          fontSize={24}
          fontFamily="medium"
          marginBottom={20}
        />

        {user && (
          <View style={styles.userInfo}>
            <CustomText
              label={`Name: ${user.name}`}
              fontSize={16}
              marginBottom={10}
            />
            <CustomText
              label={`Email: ${user.email}`}
              fontSize={16}
              marginBottom={10}
            />
            <CustomText
              label={`Role: ${user.role}`}
              fontSize={16}
              marginBottom={20}
            />
          </View>
        )}

        <CustomButton
          title="Logout"
          onPress={handleLogout}
          backgroundColor="#ff4444"
          customStyle={{ borderRadius: 8 }}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  userInfo: {
    backgroundColor: "#f5f5f5",
    padding: 15,
    borderRadius: 8,
    marginBottom: 30,
  },
});
