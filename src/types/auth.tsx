export interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "vendor" | "admin"; // ← narrowed from string
  isVerified: boolean;
}

export interface AuthState {
  user: User | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  accessToken: string | null;
  refreshToken: string | null;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: "user" | "vendor"; // ← no admin self-registration
}

export interface RegisterResponse {
  statusCode: number;
  data: {
    role: "user" | "vendor";
  };
  message: string;
  success: boolean;
}

export interface AuthData {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface AuthResponse {
  statusCode: number;
  data: AuthData;
  message: string;
  success: boolean;
}

export interface OtpPayload {
  email: string;
  otp: string;
}
