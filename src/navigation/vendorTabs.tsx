import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";
import { StyleSheet, View } from "react-native";

import VendorDashboard from "../screens/Vendor/Dashboard";
import VendorOrders from "../screens/Vendor/Orders";
import VendorProducts from "../screens/Vendor/Products";
import VendorProfile from "../screens/Vendor/Profile";

const Tab = createBottomTabNavigator();

export default function VendorTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#000",
        tabBarInactiveTintColor: "#9E9E9E",
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarIcon: ({ focused, color }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === "Dashboard") {
            iconName = focused ? "grid" : "grid-outline";
          } else if (route.name === "Products") {
            iconName = focused ? "cube" : "cube-outline";
          } else if (route.name === "Orders") {
            iconName = focused ? "receipt" : "receipt-outline";
          } else if (route.name === "VendorProfile") {
            iconName = focused ? "person" : "person-outline";
          } else {
            iconName = "help-outline";
          }

          return (
            <View style={focused ? styles.activeIconContainer : null}>
              <Ionicons name={iconName} size={24} color={color} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={VendorDashboard} />
      <Tab.Screen name="Products" component={VendorProducts} />
      <Tab.Screen name="Orders" component={VendorOrders} />
      <Tab.Screen name="VendorProfile" component={VendorProfile} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    height: 70,
    paddingTop: 12,
  },
  tabBarLabel: {
    fontSize: 11,
    fontFamily: "Regular",
  },
  activeIconContainer: {
    padding: 2,
  },
});
