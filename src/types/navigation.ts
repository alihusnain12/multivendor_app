import type {
  NavigationProp as ReactNavigationProp,
  RouteProp as ReactNavigationRouteProp,
} from "@react-navigation/native";

export type RootStackParamList = {
  Role: undefined;
  Signup: { role: "user" | "vendor" };
  Login: undefined;
  Otp: OtpParams;
  Main: undefined;
  VendorTabs: undefined;
  Splash: undefined; // ← add if missing
  Auth: undefined;
};

// Use React Navigation's built-in NavigationProp — fixes all navigate() type errors
export type NavigationProp = ReactNavigationProp<RootStackParamList>;

export type RouteProp<T extends keyof RootStackParamList> =
  ReactNavigationRouteProp<RootStackParamList, T>;

export type OtpParams = {
  email: string;
};
