
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

export default function WelcomeScreen() {
  const { colors, isDark } = useTheme();
  const { strings } = useLanguage();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={colors.background}
      />

      <View style={styles.content}>
        <View style={styles.brandSection}>
          <View
            style={[
              styles.logo,
              { backgroundColor: colors.primarySoft },
            ]}
          >
            <Text style={[styles.logoText, { color: colors.primary }]}>
              S
            </Text>
            <Text style={styles.leaf}>✦</Text>
          </View>

          <Text style={[styles.brandName, { color: colors.text }]}>
            STORIX
          </Text>

          <Text style={[styles.brandSubtitle, { color: colors.textSecondary }]}>
            SMART AGRICULTURAL STORAGE
          </Text>
        </View>

        <View style={styles.heroSection}>
          <Text style={[styles.eyebrow, { color: colors.primary }]}>
            AGRICULTURE MEETS TECHNOLOGY
          </Text>

          <Text style={[styles.title, { color: colors.text }]}>
            {strings.common.welcome}{"\n"}
            <Text style={{ color: colors.primary }}>to smarter storage.</Text>
          </Text>

          <Text
            style={[
              styles.description,
              { color: colors.textSecondary },
            ]}
          >
            Monitor your storage, manage inventory and
            keep your agricultural products under control.
          </Text>

          <View
            style={[
              styles.featureCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <View style={styles.featureRow}>
              <Text style={styles.featureIcon}>🌡️</Text>
              <View style={styles.featureText}>
                <Text style={[styles.featureTitle, { color: colors.text }]}>
                  Smart Monitoring
                </Text>
                <Text style={[styles.featureSubtitle, { color: colors.textSecondary }]}>
                  Track storage conditions
                </Text>
              </View>
            </View>

            <View style={styles.featureRow}>
              <Text style={styles.featureIcon}>📦</Text>
              <View style={styles.featureText}>
                <Text style={[styles.featureTitle, { color: colors.text }]}>
                  Inventory Management
                </Text>
                <Text style={[styles.featureSubtitle, { color: colors.textSecondary }]}>
                  Organize your stored products
                </Text>
              </View>
            </View>

            <View style={styles.featureRow}>
              <Text style={styles.featureIcon}>🔔</Text>
              <View style={styles.featureText}>
                <Text style={[styles.featureTitle, { color: colors.text }]}>
                  Intelligent Alerts
                </Text>
                <Text style={[styles.featureSubtitle, { color: colors.textSecondary }]}>
                  Stay informed about changes
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Pressable
            onPress={() => router.push("/login")}
            style={({ pressed }) => [
              styles.button,
              {
                backgroundColor: colors.primary,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <Text style={[styles.buttonText, { color: colors.onPrimary }]}>
              Get Started →
            </Text>
          </Pressable>

          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            Smarter storage. Better possibilities.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 26,
    paddingVertical: 24,
  },
  brandSection: {
    alignItems: "center",
    marginTop: 8,
  },
  logo: {
    width: 68,
    height: 68,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  logoText: {
    fontSize: 42,
    fontWeight: "800",
  },
  leaf: {
    position: "absolute",
    right: 12,
    top: 8,
    fontSize: 13,
  },
  brandName: {
    fontSize: 25,
    fontWeight: "800",
    letterSpacing: 5,
    marginTop: 12,
  },
  brandSubtitle: {
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 5,
  },
  heroSection: {
    gap: 17,
    marginVertical: 28,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  title: {
    fontSize: 35,
    fontWeight: "800",
    lineHeight: 44,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
  },
  featureCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    gap: 20,
    marginTop: 8,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  featureIcon: {
    fontSize: 25,
  },
  featureText: {
    flex: 1,
    gap: 4,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  featureSubtitle: {
    fontSize: 12,
  },
  footer: {
    gap: 16,
    alignItems: "center",
  },
  button: {
    width: "100%",
    paddingVertical: 17,
    borderRadius: 14,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
  },
  footerText: {
    fontSize: 12,
  },
});
