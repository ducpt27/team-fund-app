import { ThemedView } from "@/components/ThemedView";
import React, { memo } from "react";
import { styles } from "../styles";

const Card = memo(({ children }: { children: React.ReactNode }) => (
  <ThemedView style={styles.card}>{children}</ThemedView>
));

Card.displayName = "Card";
export default Card;
