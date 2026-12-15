
import React from "react";

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import { spacing, radius, typography } from "../../constants";

function Dashboard() {
  const { colors, isDark } = useTheme();
  const { strings } = useLanguage();

  const dashboard = strings.dashboard || {};
  const navigation = strings.navigation || {};
  const common = strings.common || {};

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good morning"
      : hour < 17
      ? "Good afternoon"
      : "Good evening";

  const styles = createStyles(colors);

  const overviewCards = [
    {
      title: dashboard.totalRooms || "Storage Rooms",
      value: "--",
      symbol: "▦",
      color: colors.info,
    },
    {
      title: dashboard.totalInventory || "Total Inventory",
      value: "--",
      symbol: "▤",
      color: colors.success,
    },
    {
      title: dashboard.activeAlerts || "Active Alerts",
      value: "--",
      symbol: "◉",
      color: colors.warning,
    },
  ];

  const quickActions = [
    {
      title: navigation.storage || "Storage",
      subtitle: "Manage storage spaces",
      symbol: "▦",
    },
    {
      title: navigation.inventory || "Inventory",
      subtitle: "Manage your produce",
      symbol: "▤",
    },
    {
      title: navigation.monitoring || "Monitoring",
      subtitle: "Track storage conditions",
      symbol: "⌁",
    },
    {
      title: "Analytics",
      subtitle: "View storage insights",
      symbol: "▥",
    },
  ];

  return (
    <LinearGradient
      colors={[colors.background, colors.surface]}
      style={styles.container}
    >
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={colors.background}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}

        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>STORIX</Text>

            <Text style={styles.tagline}>
              SMART AGRICULTURAL STORAGE
            </Text>
          </View>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>S</Text>
          </View>
        </View>

        {/* Welcome Section */}

        <View style={styles.welcomeSection}>
          <Text style={styles.greeting}>{greeting} 👋</Text>

          <Text style={styles.userName}>
            Welcome to Storix
          </Text>

          <Text style={styles.description}>
            Here's your agricultural storage overview.
          </Text>
        </View>

        {/* Overview */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {dashboard.title || "Overview"}
          </Text>

          <View style={styles.overviewGrid}>
            {overviewCards.map((item, index) => (
              <View
                key={index}
                style={styles.overviewCard}
              >
                <View
                  style={[
                    styles.iconContainer,
                    { backgroundColor: item.color + "20" },
                  ]}
                >
                  <Text
                    style={[
                      styles.iconText,
                      { color: item.color },
                    ]}
                  >
                    {item.symbol}
                  </Text>
                </View>

                <Text style={styles.cardValue}>
                  {item.value}
                </Text>

                <Text style={styles.cardLabel}>
                  {item.title}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Monitoring Preview */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Live Monitoring
          </Text>

          <View style={styles.monitoringCard}>
            <View style={styles.monitoringHeader}>
              <View>
                <Text style={styles.monitoringTitle}>
                  Storage Conditions
                </Text>

                <Text style={styles.monitoringSubtitle}>
                  Sensor readings will appear here
                </Text>
              </View>

              <View style={styles.statusBadge}>
                <View style={styles.statusDot} />

                <Text style={styles.statusText}>
                  Awaiting data
                </Text>
              </View>
            </View>

            <View style={styles.sensorRow}>
              <View style={styles.sensorItem}>
                <Text style={styles.sensorSymbol}>°C</Text>

                <Text style={styles.sensorLabel}>
                  {dashboard.temperature || "Temperature"}
                </Text>

                <Text style={styles.sensorValue}>--</Text>
              </View>

              <View style={styles.sensorDivider} />

              <View style={styles.sensorItem}>
                <Text style={styles.sensorSymbol}>%</Text>

                <Text style={styles.sensorLabel}>
                  {dashboard.humidity || "Humidity"}
                </Text>

                <Text style={styles.sensorValue}>--</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Access */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Quick Access
          </Text>

          <View style={styles.quickGrid}>
            {quickActions.map((item, index) => (
              <View
                key={index}
                style={styles.quickCard}
              >
                <View style={styles.quickIcon}>
                  <Text style={styles.quickIconText}>
                    {item.symbol}
                  </Text>
                </View>

                <Text style={styles.quickTitle}>
                  {item.title}
                </Text>

                <Text style={styles.quickSubtitle}>
                  {item.subtitle}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Footer */}

        <Text style={styles.footer}>
          {common.appName || "Storix"} · Smart Storage Management
        </Text>
      </ScrollView>
    </LinearGradient>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },

    scrollContent: {
      padding: spacing.lg,
      paddingTop: 55,
      paddingBottom: 45,
    },

    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: spacing.xxl,
    },

    brand: {
      fontSize: typography.fontSize.display,
      fontWeight: "800",
      letterSpacing: 2,
      color: colors.primary,
    },

    tagline: {
      fontSize: 9,
      fontWeight: "700",
      letterSpacing: 1.2,
      color: colors.textSecondary,
      marginTop: 3,
    },

    avatar: {
      width: 46,
      height: 46,
      borderRadius: radius.full,
      backgroundColor: colors.primarySoft,
      alignItems: "center",
      justifyContent: "center",
    },

    avatarText: {
      fontSize: 20,
      fontWeight: "700",
      color: colors.primary,
    },

    welcomeSection: {
      marginBottom: spacing.xxl,
    },

    greeting: {
      fontSize: typography.fontSize.base,
      color: colors.textSecondary,
      marginBottom: spacing.xs,
    },

    userName: {
      fontSize: typography.fontSize.xxl,
      fontWeight: "800",
      color: colors.text,
    },

    description: {
      fontSize: typography.fontSize.sm,
      color: colors.textSecondary,
      marginTop: spacing.sm,
    },

    section: {
      marginBottom: spacing.xxl,
    },

    sectionTitle: {
      fontSize: typography.fontSize.lg,
      fontWeight: "700",
      color: colors.text,
      marginBottom: spacing.base,
    },

    overviewGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      gap: spacing.md,
    },

    overviewCard: {
      width: "47%",
      flexGrow: 1,
      backgroundColor: colors.surfaceElevated,
      borderRadius: radius.lg,
      padding: spacing.base,
      borderWidth: 1,
      borderColor: colors.border,
    },

    iconContainer: {
      width: 40,
      height: 40,
      borderRadius: radius.md,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: spacing.md,
    },

    iconText: {
      fontSize: 23,
      fontWeight: "700",
    },

    cardValue: {
      fontSize: typography.fontSize.xxl,
      fontWeight: "800",
      color: colors.text,
    },

    cardLabel: {
      fontSize: typography.fontSize.sm,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },

    monitoringCard: {
      backgroundColor: colors.surfaceElevated,
      borderRadius: radius.lg,
      padding: spacing.lg,
      borderWidth: 1,
      borderColor: colors.border,
    },

    monitoringHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: spacing.sm,
    },

    monitoringTitle: {
      fontSize: typography.fontSize.base,
      fontWeight: "700",
      color: colors.text,
    },

    monitoringSubtitle: {
      fontSize: typography.fontSize.xs,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },

    statusBadge: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.primarySoft,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radius.full,
    },

    statusDot: {
      width: 7,
      height: 7,
      borderRadius: radius.full,
      backgroundColor: colors.warning,
      marginRight: spacing.xs,
    },

    statusText: {
      fontSize: 10,
      fontWeight: "600",
      color: colors.text,
    },

    sensorRow: {
      flexDirection: "row",
      marginTop: spacing.xl,
    },

    sensorItem: {
      flex: 1,
      alignItems: "center",
    },

    sensorSymbol: {
      fontSize: typography.fontSize.xl,
      fontWeight: "700",
      color: colors.primary,
    },

    sensorLabel: {
      fontSize: typography.fontSize.xs,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },

    sensorValue: {
      fontSize: typography.fontSize.xxl,
      fontWeight: "800",
      color: colors.text,
      marginTop: spacing.sm,
    },

    sensorDivider: {
      width: 1,
      backgroundColor: colors.border,
    },

    quickGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      gap: spacing.md,
    },

    quickCard: {
      width: "47%",
      flexGrow: 1,
      backgroundColor: colors.surfaceElevated,
      borderRadius: radius.lg,
      padding: spacing.base,
      borderWidth: 1,
      borderColor: colors.border,
    },

    quickIcon: {
      width: 42,
      height: 42,
      borderRadius: radius.md,
      backgroundColor: colors.primarySoft,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: spacing.md,
    },

    quickIconText: {
      fontSize: 23,
      color: colors.primary,
      fontWeight: "700",
    },

    quickTitle: {
      fontSize: typography.fontSize.base,
      fontWeight: "700",
      color: colors.text,
    },

    quickSubtitle: {
      fontSize: typography.fontSize.xs,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },

    footer: {
      textAlign: "center",
      fontSize: typography.fontSize.xs,
      color: colors.textSecondary,
      marginTop: spacing.sm,
    },
  });

export default Dashboard;
