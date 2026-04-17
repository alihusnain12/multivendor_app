import CustomButton from "@/src/components/CustomButton";
import CustomText from "@/src/components/CustomText";
import ScreenWrapper from "@/src/components/ScreenWrapper";
import { Colors } from "@/src/utils/colors";
import fonts from "@/src/utils/fontConstants";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, View } from "react-native";
import { OtpInput } from "react-native-otp-entry";

export default function Otp() {
  const navigation = useNavigation();
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        {/* Header Section */}
        <View style={styles.headerContainer}>
          <CustomText
            label="Verification code"
            fontSize={24}
            fontFamily={fonts.medium}
            color="#000"
          />
          <CustomText
            label="Enter the 4-digit code sent to your email address."
            fontSize={16}
            color={Colors.authText || "#666"}
            marginTop={15}
          />
        </View>

        {/* OTP Input Section */}
        <OtpInput
          numberOfDigits={4}
          focusColor="#000"
          focusStickBlinkingDuration={500}
          onTextChange={(text) => console.log(text)}
          onFilled={(text) => console.log(`OTP is ${text}`)}
          theme={{
            containerStyle: styles.otpContainer,
            pinCodeContainerStyle: styles.pinCodeContainer,
            pinCodeTextStyle: styles.pinCodeText,
            focusedPinCodeContainerStyle: styles.activePinCodeContainer,
          }}
        />

        {/* Resend Section */}
        <View style={styles.footer}>
          <CustomText label="Didn't receive the code? " color="#666" />
          <CustomText
            label="Resend"
            color="#000"
            fontFamily={fonts.medium}
            // onPress={() => handleResend()}
          />
        </View>
        <CustomButton
          title="Verify"
          onPress={() => {
            navigation.navigate("Main" as never);
          }}
          mainStyle={{ marginTop: 30 }}
          customStyle={{ borderRadius: 100 }}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 40,
  },
  headerContainer: {
    marginBottom: 40,
  },

  otpContainer: {
    marginVertical: 20,
    width: "100%",
  },
  pinCodeContainer: {
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 100,
    width: 50,
    height: 50,
  },
  activePinCodeContainer: {
    borderColor: Colors.buttonColor2,
    borderWidth: 2,
  },
  pinCodeText: {
    fontSize: 24,
    fontFamily: fonts.medium,
    color: "#000",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 40,
  },
});
