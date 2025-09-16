import { ThemedText } from "@/components/ThemedText";
import { Colors } from "@/constants/Colors";
import React from "react";

export const LinkText: React.FC<React.ComponentProps<typeof ThemedText>> = ({ style, ...props }) => {
  return <ThemedText {...props} style={[{ color: Colors.link, fontWeight: "600" }, style]} />;
};
