import { useNavigation } from "@react-navigation/native";
import { useAppDispatch, useAppSelector } from "../hooks/store.hooks";
import {
  clearError,
  loginThunk,
  logoutThunk,
  otpThunk,
  registerThunk,
} from "../redux/Slices/authSlice";
import type { LoginPayload, OtpPayload, RegisterPayload } from "../types/auth";
import type { NavigationProp } from "../types/navigation";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const { user, status, error, accessToken, refreshToken } = useAppSelector(
    (s) => s.auth,
  );

  const login = async (payload: LoginPayload) => {
    const result = await dispatch(loginThunk(payload));
    if (loginThunk.fulfilled.match(result)) {
      const role = result.payload.data.user.role;
      navigation.navigate(role === "vendor" ? "VendorTabs" : "Main");
    }
  };

  const register = async (payload: RegisterPayload) => {
    const result = await dispatch(registerThunk(payload));
    if (registerThunk.fulfilled.match(result)) {
      navigation.navigate("Otp", { email: payload.email });
    }
  };

  const verifyOtp = async (payload: OtpPayload) => {
    const result = await dispatch(otpThunk(payload));
    if (otpThunk.fulfilled.match(result)) {
      const role = result.payload.data.user.role;
      navigation.navigate(role === "vendor" ? "VendorTabs" : "Main");
    }
  };

  const logout = async () => {
    await dispatch(logoutThunk());
    navigation.navigate("Auth");
  };

  return {
    user,
    status,
    loading: status === "loading",
    error,
    accessToken,
    refreshToken,
    login,
    register,
    verifyOtp,
    logout,
    clearError: () => dispatch(clearError()),
  };
};
