import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { authApi } from "../../services/auth.api";
import type {
  AuthState,
  LoginPayload,
  OtpPayload,
  RegisterPayload,
} from "../../types/auth";

// ─── Async Thunks ─────────────────────────────────────────────────────────────

//--------------------Login--------------------
export const loginThunk = createAsyncThunk(
  "login",
  async (payload: LoginPayload, { rejectWithValue }) => {
    try {
      return await authApi.login(payload);
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message ?? "Login failed");
    }
  },
);

//--------------------Register--------------------
export const registerThunk = createAsyncThunk(
  "register",
  async (payload: RegisterPayload, { rejectWithValue }) => {
    try {
      return await authApi.register(payload);
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message ?? "Register failed");
    }
  },
);

//--------------------OTP--------------------
export const otpThunk = createAsyncThunk(
  "verifyOtp",
  async (payload: OtpPayload, { rejectWithValue }) => {
    try {
      return await authApi.verifyOtp(payload);
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message ?? "OTP verification failed",
      );
    }
  },
);

//--------------------Logout--------------------
export const logoutThunk = createAsyncThunk(
  "logout",
  async (_, { rejectWithValue }) => {
    try {
      return await authApi.logout();
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message ?? "Logout failed");
    }
  },
);

// ─── Initial State ────────────────────────────────────────────────────────────

const initialState: AuthState = {
  user: null,
  status: "idle",
  error: null,
  accessToken: null,
  refreshToken: null,
};

// ─── Slice ────────────────────────────────────────────────────────────────────

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
    // For manually setting tokens (e.g. after Clerk login)
    setTokens(state, action) {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.user = action.payload.user;
    },
  },
  extraReducers: (builder) => {
    const pending = (state: AuthState) => {
      state.status = "loading";
      state.error = null;
    };
    const rejected = (state: AuthState, action: any) => {
      state.status = "failed";
      state.error = action.payload ?? "Something went wrong";
    };

    builder
      // ── Login ──────────────────────────────────────────────────
      .addCase(loginThunk.pending, pending)
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.data.user;
        state.accessToken = action.payload.data.accessToken;
        state.refreshToken = action.payload.data.refreshToken;
      })
      .addCase(loginThunk.rejected, rejected)

      // ── Register ───────────────────────────────────────────────
      .addCase(registerThunk.pending, pending)
      .addCase(registerThunk.fulfilled, (state) => {
        state.status = "succeeded";
        // Don't set user yet — wait for OTP verification
      })
      .addCase(registerThunk.rejected, rejected)

      // ── OTP Verification ───────────────────────────────────────
      .addCase(otpThunk.pending, pending)
      .addCase(otpThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.data.user;
        state.accessToken = action.payload.data.accessToken;
        state.refreshToken = action.payload.data.refreshToken;
      })
      .addCase(otpThunk.rejected, rejected)

      // ── Logout ─────────────────────────────────────────────────
      .addCase(logoutThunk.pending, pending)
      .addCase(logoutThunk.fulfilled, (state) => {
        state.status = "succeeded";
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        state.error = null;
      })
      .addCase(logoutThunk.rejected, rejected);
  },
});

export const { clearError, setTokens } = authSlice.actions;
export default authSlice.reducer;
