import CustomButton from "@/src/components/CustomButton";
import CustomText from "@/src/components/CustomText";
import ScreenWrapper from "@/src/components/ScreenWrapper";
import { useAuth } from "@/src/hooks/useAuth";
import { RootStackParamList } from "@/src/types/navigation";
import { Colors } from "@/src/utils/colors";
import fonts from "@/src/utils/fontConstants";
import { useNavigation } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { StyleSheet, View } from "react-native";
import { OtpInput } from "react-native-otp-entry";

type OtpScreenProps = NativeStackScreenProps<RootStackParamList, "Otp">;

export default function Otp({ route }: OtpScreenProps) {
  const navigation = useNavigation();
  const { email } = route.params;
  const [otp, setOtp] = React.useState("");
  const { verifyOtp, loading, error, clearError } = useAuth();

  const handleVerify = async () => {
    if (otp.length < 6) return;
    await verifyOtp({ email, otp });
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <CustomText
            label="Verification code"
            fontSize={24}
            fontFamily={fonts.medium}
            color="#000"
          />
          <CustomText
            label={`Enter the 6-digit code sent to ${email}`}
            fontSize={16}
            color={Colors.authText || "#666"}
            marginTop={15}
          />
          {/* Show error if any */}
          {error && (
            <CustomText
              label={error}
              fontSize={13}
              color="red"
              marginTop={10}
            />
          )}
        </View>

        <OtpInput
          numberOfDigits={6}
          focusColor="#000"
          focusStickBlinkingDuration={500}
          onTextChange={(text) => {
            clearError();
            setOtp(text);
          }}
          onFilled={(text) => {
            setOtp(text);
            // Auto-submit when all digits are filled
            verifyOtp({ email, otp: text });
          }}
          theme={{
            containerStyle: styles.otpContainer,
            pinCodeContainerStyle: styles.pinCodeContainer,
            pinCodeTextStyle: styles.pinCodeText,
            focusedPinCodeContainerStyle: styles.activePinCodeContainer,
          }}
        />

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
          title={loading ? "Verifying..." : "Verify"}
          onPress={handleVerify}
          disabled={otp.length < 6 || loading}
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
