import { Ionicons } from "@expo/vector-icons";
import {
  createDrawerNavigator,
  DrawerContentComponentProps,
} from "@react-navigation/drawer";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MyOrders from "../screens/Main/MyOrders";
import { Colors } from "../utils/colors";
import fonts from "../utils/fontConstants";
import Tabs from "./Tabs";

const CustomDrawerContent: React.FC<DrawerContentComponentProps> = (props) => {
  const [isDarkMode, setIsDarkMode] = React.useState(false);

  const navigationItems = [
    {
      icon: "home-outline",
      label: "Homepage",
      onPress: () => props.navigation.navigate("Tabs", { screen: "Home" }),
      isActive: true,
    },
    {
      icon: "compass-outline",
      label: "Discover",
      onPress: () => props.navigation.navigate("Tabs", { screen: "Discover" }),
      isActive: false,
    },
    {
      icon: "receipt-outline",
      label: "My Order",
      onPress: () => props.navigation.navigate("MyOrders"),
      isActive: false,
    },
    {
      icon: "person-outline",
      label: "My profile",
      onPress: () => props.navigation.navigate("Tabs", { screen: "Profile" }),
      isActive: false,
    },
  ];

  const otherItems = [
    {
      icon: "settings-outline",
      label: "Setting",
      onPress: () => console.log("Setting pressed"),
    },
    {
      icon: "help-circle-outline",
      label: "Support",
      onPress: () => console.log("Support pressed"),
    },
    {
      icon: "information-circle-outline",
      label: "About us",
      onPress: () => console.log("About us pressed"),
    },
  ];

  return (
    <View style={styles.container}>
      {/* Profile Section */}
      <View style={styles.profileSection}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={32} color={Colors.white} />
        </View>
        <Text style={styles.userName}>John Doe</Text>
        <Text style={styles.userEmail}>johndoe@example.com</Text>
      </View>

      {/* Navigation Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>NAVIGATION</Text>
        {navigationItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.menuItem, item.isActive && styles.activeMenuItem]}
            onPress={item.onPress}
            activeOpacity={0.7}
          >
            <Ionicons
              name={item.icon as keyof typeof Ionicons.glyphMap}
              size={22}
              color={item.isActive ? Colors.white : Colors.buttonColor2}
            />
            <Text
              style={[styles.menuText, item.isActive && styles.activeMenuText]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Other Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>OTHER</Text>
        {otherItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={item.onPress}
            activeOpacity={0.7}
          >
            <Ionicons
              name={item.icon as keyof typeof Ionicons.glyphMap}
              size={22}
              color={Colors.buttonColor2}
            />
            <Text style={styles.menuText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Dark Mode Toggle */}
      <View style={styles.darkModeSection}>
        <View style={styles.darkModeContainer}>
          <Ionicons
            name={isDarkMode ? "moon" : "sunny"}
            size={20}
            color={Colors.buttonColor2}
          />
          <Text style={styles.darkModeText}>
            {isDarkMode ? "Dark" : "Light"}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.toggleSwitch, isDarkMode && styles.toggleSwitchActive]}
          onPress={() => setIsDarkMode(!isDarkMode)}
          activeOpacity={0.8}
        >
          <View
            style={[
              styles.toggleCircle,
              isDarkMode && styles.toggleCircleActive,
            ]}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: "front",
        drawerStyle: styles.drawerStyle,
        drawerContentStyle: styles.drawerContentStyle,
        overlayColor: "rgba(0, 0, 0, 0.5)",
        swipeEnabled: true,
        drawerPosition: "left",
      }}
    >
      <Drawer.Screen
        name="Tabs"
        component={Tabs}
        options={{
          title: "Main",
        }}
      />
      <Drawer.Screen
        name="MyOrders"
        component={MyOrders}
        options={{
          title: "My Orders",
        }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    overflow: "hidden",
  },
  profileSection: {
    backgroundColor: Colors.buttonColor2,
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: Colors.white,
    marginBottom: 16,
  },
  userName: {
    fontSize: 20,
    fontFamily: fonts.semiBold,
    color: Colors.white,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: Colors.white,
    opacity: 0.8,
  },
  section: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: fonts.semiBold,
    color: Colors.authText,
    marginBottom: 16,
    letterSpacing: 1,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 4,
    borderRadius: 12,
  },
  activeMenuItem: {
    backgroundColor: Colors.buttonColor2,
  },
  menuText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: Colors.buttonColor2,
    marginLeft: 16,
    flex: 1,
  },
  activeMenuText: {
    color: Colors.white,
  },
  darkModeSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    marginTop: 20,
  },
  darkModeContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  darkModeText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: Colors.buttonColor2,
    marginLeft: 12,
  },
  toggleSwitch: {
    width: 50,
    height: 28,
    backgroundColor: "#e0e0e0",
    borderRadius: 14,
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  toggleSwitchActive: {
    backgroundColor: Colors.buttonColor2,
  },
  toggleCircle: {
    width: 22,
    height: 22,
    backgroundColor: Colors.white,
    borderRadius: 11,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  toggleCircleActive: {
    alignSelf: "flex-end",
  },
  drawerStyle: {
    backgroundColor: Colors.bg,
    width: "80%",
  },
  drawerContentStyle: {
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    overflow: "hidden",
  },
});
