import { Ionicons } from "@expo/vector-icons";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "../utils/colors";
import fonts from "../utils/fontConstants";

interface CommonHeaderProps {
  title: string;
  showNotification?: boolean;
  onNotificationPress?: () => void;
}

const CommonHeader: React.FC<CommonHeaderProps> = ({
  title,
  showNotification = false,
  onNotificationPress,
}) => {
  const navigation = useNavigation();

  const openDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={openDrawer} style={styles.menuButton}>
        <Ionicons name="menu-outline" size={24} color="black" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>{title}</Text>

      {showNotification && (
        <TouchableOpacity
          onPress={onNotificationPress}
          style={styles.notificationWrapper}
        >
          <Ionicons name="notifications-outline" size={24} color="black" />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      )}

      {!showNotification && <View style={styles.placeholder} />}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.1)",
  },
  menuButton: {
    padding: 8,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontFamily: fonts.medium,
    color: Colors.buttonColor2,
    marginLeft: 16,
    textAlign: "center",
  },
  notificationWrapper: {
    position: "relative",
    padding: 8,
  },
  notificationBadge: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primaryColor,
  },
  placeholder: {
    width: 40,
  },
});

export default CommonHeader;
