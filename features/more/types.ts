import type { IconSymbolName } from "@/components/ui/IconSymbol";
import { LinearGradientProps } from "expo-linear-gradient";

export type Item = {
  key: string;
  title: string;
  icon: IconSymbolName;
  tint?: string;
  colors: LinearGradientProps["colors"];
  onPress?: () => void;
};