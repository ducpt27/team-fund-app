import { ThemedView } from "@/components/ThemedView";
import React, { memo } from "react";
import { StyleSheet } from "react-native";

const Card = memo(({ children }: { children: React.ReactNode }) => (
  <ThemedView style={styles.card}>{children}</ThemedView>
));

Card.displayName = "Card";
export default Card;

export const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
});
