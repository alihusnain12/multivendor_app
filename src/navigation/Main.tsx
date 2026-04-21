import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DrawerNavigator from "./Drawer";
import Tabs from "./Tabs";
// ← VendorTabs removed from here entirely

const Stack = createNativeStackNavigator();

export default function Main() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainDrawer" component={DrawerNavigator} />
      <Stack.Screen name="Tabs" component={Tabs} />
    </Stack.Navigator>
  );
}
