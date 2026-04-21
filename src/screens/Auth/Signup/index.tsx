import CustomButton from "@/src/components/CustomButton";
import CustomInput from "@/src/components/CustomInput";
import CustomText from "@/src/components/CustomText";
import { NavigationProp, RouteProp } from "@/src/types/navigation";
import { Colors } from "@/src/utils/colors";
import fonts from "@/src/utils/fontConstants";
import { useNavigation, useRoute } from "@react-navigation/native";
import React, { useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import ScreenWrapper from "../../../components/ScreenWrapper";
import { useAuth } from "../../../hooks/useAuth";

export default function Signup() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp<"Signup">>();
  const { register, loading, clearError } = useAuth();
  const { role } = route.params;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSignup = async () => {
    if (!formData.name || !formData.email || !formData.password) {
      alert("Please fill all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match");
      return;
    }

    clearError();

    await register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: role,
    });
  };

  return (
    <ScreenWrapper paddingHorizontal={30}>
      <CustomText
        label="Create"
        fontSize={24}
        fontFamily={fonts.medium}
        paddingTop={40}
      />
      <CustomText
        label="your account"
        fontSize={24}
        fontFamily={fonts.medium}
        paddingTop={10}
      />

      <View style={styles.inputContainer}>
        <CustomInput
          placeholder="Name"
          value={formData.name}
          onChangeText={(value) => handleInputChange("name", value)}
        />
        <CustomInput
          placeholder="Email"
          value={formData.email}
          onChangeText={(value) => handleInputChange("email", value)}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <CustomInput
          placeholder="Password"
          secureTextEntry
          value={formData.password}
          onChangeText={(value) => handleInputChange("password", value)}
        />
        <CustomInput
          placeholder="Confirm Password"
          secureTextEntry
          value={formData.confirmPassword}
          onChangeText={(value) => handleInputChange("confirmPassword", value)}
        />

        <CustomButton
          title={loading ? "Signing Up..." : "Sign Up"}
          mainStyle={{ marginTop: 20 }}
          customStyle={{ borderRadius: 40 }}
          onPress={handleSignup}
          disabled={loading}
        />

        {role !== "vendor" && (
          <>
            <CustomText
              label="Or sign up with"
              fontSize={14}
              marginTop={30}
              textAlign="center"
              fontFamily={fonts.regular}
            />
            <TouchableOpacity style={styles.socialLoginContainer}>
              <Image
                source={require("../../../assets/images/google.webp")}
                style={{ width: 20, height: 20, borderRadius: 10 }}
              />
              <CustomText label="Google" fontSize={14} />
            </TouchableOpacity>
          </>
        )}

        <View style={styles.signinContainer}>
          <CustomText label="Already have an account?" fontSize={14} />
          <CustomText
            label="Sign In"
            fontSize={14}
            fontFamily={fonts.medium}
            color={Colors.buttonColor2}
            onPress={() => navigation.navigate("Login")}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    marginTop: 70,
  },
  socialLoginContainer: {
    flexDirection: "row",
    marginTop: 20,
    justifyContent: "center",
    borderRadius: 25,
    borderColor: Colors.buttonColor2,
    borderWidth: 1,
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 20,
  },
  signinContainer: {
    alignItems: "center",
    flexDirection: "row",
    gap: 5,
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 90,
  },
});
