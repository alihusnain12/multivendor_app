import CustomButton from "@/src/components/CustomButton";
import CustomInput from "@/src/components/CustomInput";
import CustomText from "@/src/components/CustomText";
import { useAppDispatch } from "@/src/hooks/store.hooks";
import { useAuth } from "@/src/hooks/useAuth";
import { setTokens } from "@/src/redux/Slices/authSlice";
import type { NavigationProp } from "@/src/types/navigation";
import { Colors } from "@/src/utils/colors";
import fonts from "@/src/utils/fontConstants";
import { useAuth as useClerkAuth, useOAuth } from "@clerk/clerk-expo";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import ScreenWrapper from "../../../components/ScreenWrapper";

export default function Login() {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();
  const { login, error, loading, clearError } = useAuth();
  const { startOAuthFlow } = useOAuth({ strategy: "oauth_google" });
  const { getToken, isSignedIn } = useClerkAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);
  const [pendingClerkSync, setPendingClerkSync] = useState(false);
  const [pendingRole] = useState<"user" | "vendor">("user");

  // ── Watch for Clerk session becoming active, then sync to MongoDB ──────────
  useEffect(() => {
    if (isSignedIn && pendingClerkSync) {
      syncClerkUserToMongo();
    }
  }, [isSignedIn, pendingClerkSync]);

  const syncClerkUserToMongo = async () => {
    try {
      // Now session is active, getToken() works reliably
      const clerkToken = await getToken();
      if (!clerkToken) return;

      const response = await fetch(
        "http://localhost:8000/api/users/clerk-login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${clerkToken}`,
          },
          body: JSON.stringify({ role: pendingRole }),
        },
      );

      const data = await response.json();

      if (data.success) {
        dispatch(
          setTokens({
            accessToken: data.data.accessToken,
            refreshToken: data.data.refreshToken,
            user: data.data.user,
          }),
        );
        navigation.navigate(
          data.data.user.role === "vendor" ? "VendorTabs" : "Main",
        );
      } else {
        console.error("Backend sync failed:", data.message);
      }
    } catch (err) {
      console.error("Clerk sync error:", err);
    } finally {
      setGoogleLoading(false);
      setPendingClerkSync(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setGoogleLoading(true);
      const { createdSessionId, setActive } = await startOAuthFlow();

      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
        // Signal the useEffect to sync once isSignedIn flips to true
        setPendingClerkSync(true);
      } else {
        setGoogleLoading(false);
      }
    } catch (err) {
      console.error("Google OAuth error:", err);
      setGoogleLoading(false);
    }
  };

  const handleLoginPress = async () => {
    clearError();
    await login({ email, password });
  };

  return (
    <ScreenWrapper paddingHorizontal={30}>
      <CustomText
        label="Log into"
        fontSize={24}
        fontFamily={fonts.medium}
        paddingTop={40}
      />
      <CustomText
        label="your account"
        fontSize={24}
        fontFamily={fonts.medium}
        marginTop={10}
      />

      {error && (
        <CustomText label={error} fontSize={13} color="red" marginTop={10} />
      )}

      <View style={styles.inputContainer}>
        <CustomInput
          placeholder="Email"
          value={email}
          onChangeText={(val) => {
            clearError();
            setEmail(val);
          }}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <CustomInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={(val) => {
            clearError();
            setPassword(val);
          }}
        />

        <View style={styles.forgotPasswordContainer}>
          <CustomText label="Forgot Password?" fontSize={14} marginTop={10} />
        </View>

        <CustomButton
          title="Sign In"
          loading={loading}
          mainStyle={{ marginTop: 20 }}
          customStyle={{ borderRadius: 40 }}
          onPress={handleLoginPress}
          disabled={loading}
        />

        <CustomText
          label="Or login with"
          fontSize={14}
          marginTop={30}
          textAlign="center"
          fontFamily={fonts.regular}
        />

        <TouchableOpacity
          style={styles.socialLoginContainer}
          onPress={handleGoogleLogin}
          disabled={googleLoading}
        >
          <Image
            source={require("../../../assets/images/google.webp")}
            style={{ width: 20, height: 20, borderRadius: 10 }}
          />
          <CustomText
            label={googleLoading ? "Connecting..." : "Google"}
            fontSize={14}
          />
        </TouchableOpacity>

        <View style={styles.signupContainer}>
          <CustomText label="Don't have an account?" fontSize={14} />
          <CustomText
            label="Sign Up"
            fontSize={14}
            fontFamily={fonts.medium}
            color={Colors.buttonColor2}
            onPress={() => navigation.navigate("Role")}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  inputContainer: { marginTop: 70 },
  forgotPasswordContainer: { alignItems: "flex-end" },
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
  signupContainer: {
    alignItems: "center",
    flexDirection: "row",
    gap: 5,
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 90,
  },
});
