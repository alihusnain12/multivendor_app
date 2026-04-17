import CustomButton from "@/src/components/CustomButton";
import CustomInput from "@/src/components/CustomInput";
import CustomText from "@/src/components/CustomText";
import { Colors } from "@/src/utils/colors";
import fonts from "@/src/utils/fontConstants";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import ScreenWrapper from "../../../components/ScreenWrapper";

export default function Login() {
  const navigation = useNavigation();
  return (
    <ScreenWrapper paddingHorizontal={30}>
      <CustomText
        label={"Log into"}
        fontSize={24}
        fontFamily={fonts.medium}
        paddingTop={40}
      />
      <CustomText
        label={"your account"}
        fontSize={24}
        fontFamily={fonts.medium}
        marginTop={10}
      />
      <View style={styles.inputContainer}>
        <CustomInput placeholder="Email" />
        <CustomInput placeholder="Password" secureTextEntry />
        <View style={styles.forgotPasswordContainer}>
          <CustomText label="Forgot Password?" fontSize={14} marginTop={10} />
        </View>
        <CustomButton
          title="Login"
          mainStyle={{ marginTop: 20 }}
          customStyle={{ borderRadius: 40 }}
          onPress={() => navigation.navigate("Main" as never)}
        />
        <CustomText
          label="Or login with"
          fontSize={14}
          marginTop={30}
          textAlign="center"
          fontFamily={fonts.regular}
        />
        <TouchableOpacity style={styles.socialLoginContainer}>
          <Image
            source={require("../../../assets/images/google.webp")}
            style={{
              width: 20,
              height: 20,
              borderRadius: 10,
            }}
          />
          <CustomText label="Google" fontSize={14} />
        </TouchableOpacity>
        <View
          style={{
            alignItems: "center",
            flexDirection: "row",
            gap: 5,
            justifyContent: "center",
            alignSelf: "center",
            marginTop: 90,
          }}
        >
          <CustomText label="Don't have an account?" fontSize={14} />
          <CustomText
            label="Sign Up"
            fontSize={14}
            fontFamily={fonts.medium}
            color={Colors.buttonColor2}
            onPress={() => navigation.navigate("Signup" as never)}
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
  forgotPasswordContainer: {
    alignItems: "flex-end",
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
});
