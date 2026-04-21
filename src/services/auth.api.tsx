import type {
  AuthResponse,
  LoginPayload,
  OtpPayload,
  RegisterPayload,
  RegisterResponse,
} from "../types/auth";
import { api } from "./index";

export const authApi = {
  // -------LOGIN-------
  login: (payload: LoginPayload) =>
    api.post<AuthResponse>("users/login", payload).then((r) => r.data),

  // -------REGISTER-------
  register: (payload: RegisterPayload) =>
    api.post<RegisterResponse>("users/register", payload).then((r) => r.data),

  //--------Otp-------
  verifyOtp: (payload: OtpPayload) =>
    api.post<AuthResponse>("users/verify-otp", payload).then((r) => r.data),

  //--------Logout
  logout: () => api.post("users/logout").then((r) => r.data),
};
