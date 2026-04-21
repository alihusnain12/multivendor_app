import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SplashScreen from "../screens/SplashScreen";
import Auth from "./Auth";
import Main from "./Main";
import VendorTabs from "./vendorTabs"; // ← moved here

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Auth" component={Auth} />
      <Stack.Screen name="Main" component={Main} />
      <Stack.Screen name="VendorTabs" component={VendorTabs} />
      {/* ← top level */}
    </Stack.Navigator>
  );
}
