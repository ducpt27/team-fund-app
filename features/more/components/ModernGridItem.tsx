import { IconSymbol } from "@/components/ui/IconSymbol";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { Item } from "../types";

type Props = {
  item: Item;
  onPress?: () => void;
};

function ModernGridItem({ item, onPress }: Props) {
  return (
    <Pressable style={styles.item} onPress={onPress}>
      <LinearGradient colors={item.colors} style={styles.iconWrap}>
        <IconSymbol name={item.icon} size={24} color="#fff" />
      </LinearGradient>
      <Text style={styles.label}>{item.title}</Text>
    </Pressable>
  );
}

export default ModernGridItem;

const styles = StyleSheet.create({
  item: {
    width: "25%",
    alignItems: "center",
    marginVertical: 12,
    gap: 6,
  },
  iconWrap: {
    width: 54,
    height: 54,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 13,
    fontWeight: "500",
    color: "#344054",
    textAlign: "center",
  },
});
