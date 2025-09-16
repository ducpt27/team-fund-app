// src/features/overview/DashboardScreen.tsx
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import React from "react";
import { Platform, ScrollView, StyleSheet } from "react-native";
import FinanceCard from "./components/FinanceCard";

export default function OverviewScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ThemedText
          type="title"
          style={{ paddingBottom: 12, paddingHorizontal: 12 }}
        >
          Tổng quan
        </ThemedText>
        <FinanceCard />
      </ScrollView>
    </ThemedView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E6F6F4" },
  scroll: {
    paddingBottom: 16,
    paddingTop: Platform.select({ ios: 40, android: 32 }),
  },
});
