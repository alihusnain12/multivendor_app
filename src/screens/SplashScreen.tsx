import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, Easing, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppSelector } from "../hooks/store.hooks";
import type { NavigationProp } from "../types/navigation";
import { Colors } from "../utils/colors";
import fonts from "../utils/fontConstants";

const { width } = Dimensions.get("window");

export default function SplashScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();

  // ── Read auth state from Redux ──────────────────────────────────────────────
  const { accessToken, user } = useAppSelector((s) => s.auth);

  const gemScale = useRef(new Animated.Value(0)).current;
  const gemOpacity = useRef(new Animated.Value(0)).current;
  const gemRotate = useRef(new Animated.Value(0)).current;
  const titleY = useRef(new Animated.Value(20)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const ring1Scale = useRef(new Animated.Value(0.6)).current;
  const ring1Opacity = useRef(new Animated.Value(0.5)).current;
  const ring2Scale = useRef(new Animated.Value(0.6)).current;
  const ring2Opacity = useRef(new Animated.Value(0.4)).current;
  const dot1Opacity = useRef(new Animated.Value(0)).current;
  const dot2Opacity = useRef(new Animated.Value(0)).current;
  const dot3Opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(gemScale, {
        toValue: 1,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(gemOpacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(gemRotate, {
        toValue: 1,
        duration: 900,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    Animated.sequence([
      Animated.delay(300),
      Animated.parallel([
        Animated.spring(titleY, {
          toValue: 0,
          tension: 80,
          friction: 10,
          useNativeDriver: true,
        }),
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    Animated.sequence([
      Animated.delay(600),
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();

    const pulseRing = (
      scale: Animated.Value,
      opacity: Animated.Value,
      delay: number,
    ) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.parallel([
            Animated.timing(scale, {
              toValue: 1.8,
              duration: 1800,
              easing: Easing.out(Easing.quad),
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0,
              duration: 1800,
              useNativeDriver: true,
            }),
          ]),
          Animated.parallel([
            Animated.timing(scale, {
              toValue: 0.6,
              duration: 0,
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0.5,
              duration: 0,
              useNativeDriver: true,
            }),
          ]),
        ]),
      ).start();

    pulseRing(ring1Scale, ring1Opacity, 0);
    pulseRing(ring2Scale, ring2Opacity, 900);

    const bounceDot = (anim: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0.3,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.delay(600),
        ]),
      ).start();

    Animated.sequence([Animated.delay(800)]).start(() => {
      bounceDot(dot1Opacity, 0);
      bounceDot(dot2Opacity, 200);
      bounceDot(dot3Opacity, 400);
    });

    // ── Navigate after 3s based on token ──────────────────────────────────────
    const timer = setTimeout(() => {
      if (accessToken && user) {
        // Token exists — go straight to the right tabs
        navigation.navigate(user.role === "vendor" ? "VendorTabs" : "Main");
      } else {
        // No token — go to auth flow
        navigation.navigate("Auth");
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const spin = gemRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["-15deg", "0deg"],
  });

  const RING_SIZE = width * 0.55;

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <View style={styles.bgCircle1} />
      <View style={styles.bgCircle2} />

      <Animated.View
        style={[
          styles.ring,
          { width: RING_SIZE, height: RING_SIZE, borderRadius: RING_SIZE / 2 },
          { transform: [{ scale: ring1Scale }], opacity: ring1Opacity },
        ]}
      />
      <Animated.View
        style={[
          styles.ring,
          { width: RING_SIZE, height: RING_SIZE, borderRadius: RING_SIZE / 2 },
          { transform: [{ scale: ring2Scale }], opacity: ring2Opacity },
        ]}
      />

      <Animated.View
        style={{
          transform: [{ scale: gemScale }, { rotate: spin }],
          opacity: gemOpacity,
          marginBottom: 28,
        }}
      >
        <GemIcon size={88} />
      </Animated.View>

      <Animated.Text
        style={[
          styles.title,
          { opacity: titleOpacity, transform: [{ translateY: titleY }] },
        ]}
      >
        GemStore
      </Animated.Text>

      <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
        PREMIUM · CURATED · RARE
      </Animated.Text>

      <View style={styles.dotsRow}>
        {[dot1Opacity, dot2Opacity, dot3Opacity].map((anim, i) => (
          <Animated.View key={i} style={[styles.dot, { opacity: anim }]} />
        ))}
      </View>
    </View>
  );
}

function GemIcon({ size }: { size: number }) {
  const s = size;
  return (
    <View
      style={{
        width: s,
        height: s,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        style={[
          styles.gemOuter,
          { width: s, height: s, borderRadius: s * 0.15 },
        ]}
      />
      <View
        style={[
          styles.gemOuter,
          {
            width: s,
            height: s,
            borderRadius: s * 0.15,
            transform: [{ rotate: "30deg" }],
            position: "absolute",
          },
        ]}
      />
      <View
        style={[
          styles.gemInner,
          {
            width: s * 0.45,
            height: s * 0.45,
            borderRadius: s * 0.08,
            position: "absolute",
            top: s * 0.12,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.buttonColor,
    overflow: "hidden",
  },
  bgCircle1: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "rgba(255,255,255,0.06)",
    top: -60,
    left: -60,
  },
  bgCircle2: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(255,255,255,0.05)",
    bottom: -40,
    right: -40,
  },
  ring: {
    position: "absolute",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.25)",
  },
  gemOuter: {
    backgroundColor: "rgba(255,255,255,0.18)",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.5)",
  },
  gemInner: { backgroundColor: "rgba(255,255,255,0.3)" },
  title: {
    color: "#FFFFFF",
    fontSize: 32,
    fontFamily: fonts.bold,
    letterSpacing: 2,
    marginBottom: 10,
  },
  tagline: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 11,
    fontFamily: fonts.regular,
    letterSpacing: 3,
    marginBottom: 60,
  },
  dotsRow: { position: "absolute", bottom: 60, flexDirection: "row", gap: 10 },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.9)",
  },
});
