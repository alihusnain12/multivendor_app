import ScreenWrapper from "@/src/components/ScreenWrapper";
import { NavigationProp } from "@/src/types/navigation";
import { Colors } from "@/src/utils/colors";
import fonts from "@/src/utils/fontConstants";
import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Role = "user" | "vendor";

const roles = [
  {
    id: "user" as Role,
    title: "Buyer",
    description: "Browse products, place orders, and track your purchases.",
    tag: "Most common",
    tagColor: "#E6F1FB",
    tagTextColor: "#185FA5",
    iconBg: "#E6F1FB",
    accent: Colors.buttonColor2,
  },
  {
    id: "vendor" as Role,
    title: "Vendor",
    description:
      "List products, manage inventory, and receive payouts via Stripe.",
    tag: "Requires Stripe onboarding",
    tagColor: "#E1F5EE",
    tagTextColor: "#0F6E56",
    iconBg: "#E1F5EE",
    accent: Colors.buttonColor2,
  },
];

export default function Role() {
  const [selected, setSelected] = useState<Role | null>(null);
  const navigation = useNavigation<NavigationProp>();

  const handleContinue = () => {
    if (!selected) return;
    // Pass role to next screen (register/clerk-login)
    navigation.navigate("Signup", { role: selected });
  };

  return (
    <ScreenWrapper>
      <View style={styles.inner}>
        <Text style={styles.heading}>How will you use the app?</Text>
        <Text style={styles.subheading}>
          Choose a role to get started. You can change this later.
        </Text>

        {roles.map((role) => (
          <TouchableOpacity
            key={role.id}
            style={[
              styles.card,
              selected === role.id && {
                borderColor: role.accent,
                borderWidth: 2,
              },
            ]}
            onPress={() => setSelected(role.id)}
            activeOpacity={0.8}
          >
            {/* Check badge */}
            {selected === role.id && (
              <View
                style={[styles.checkBadge, { backgroundColor: role.accent }]}
              >
                <Text style={styles.checkMark}>✓</Text>
              </View>
            )}

            <View style={[styles.iconWrap, { backgroundColor: role.iconBg }]}>
              <Text style={{ fontSize: 22 }}>
                {role.id === "user" ? "👤" : "🛍️"}
              </Text>
            </View>

            <Text style={styles.roleTitle}>{role.title}</Text>
            <Text style={styles.roleDesc}>{role.description}</Text>

            <View style={[styles.tag, { backgroundColor: role.tagColor }]}>
              <Text style={[styles.tagText, { color: role.tagTextColor }]}>
                {role.tag}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.button, !selected && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={!selected}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>
            {selected === "vendor"
              ? "Continue as Vendor"
              : selected === "user"
                ? "Continue as Buyer"
                : "Continue"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.terms}>
          By continuing you agree to our{" "}
          <Text style={styles.termsLink}>Terms of Service</Text>
        </Text>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  inner: { flex: 1, justifyContent: "center" },
  step: {
    fontSize: 12,
    color: "#888",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  heading: {
    fontSize: 24,
    fontFamily: fonts.medium,
    color: "#111",
    marginBottom: 6,
  },
  subheading: { fontSize: 14, color: "#666", marginBottom: 24, lineHeight: 20 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#e5e5e5",
    padding: 20,
    marginBottom: 12,
    gap: 8,
    position: "relative",
  },
  checkBadge: {
    position: "absolute",
    top: 14,
    right: 14,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  checkMark: { color: "white", fontSize: 12, fontWeight: "600" },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  roleTitle: { fontSize: 16, fontFamily: fonts.medium, color: "#111" },
  roleDesc: { fontSize: 13, color: "#666", lineHeight: 19 },
  tag: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 4,
  },
  tagText: { fontSize: 11, fontFamily: fonts.medium },
  button: {
    backgroundColor: Colors.buttonColor2,
    borderRadius: 40,
    padding: 15,
    alignItems: "center",
    marginTop: 8,
  },
  buttonDisabled: { opacity: 0.35 },
  buttonText: { color: "white", fontSize: 15, fontFamily: fonts.medium },
  terms: { fontSize: 12, color: "#999", textAlign: "center", marginTop: 14 },
  termsLink: { color: "#378ADD" },
});
