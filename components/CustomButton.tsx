// components/CustomButton.tsx
import { ThemedText } from "@/components/ThemedText";
import { Colors } from "@/constants/Colors";
import React, { PropsWithChildren } from "react";
import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native";

type ButtonVariant = "primary" | "outline" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

export interface CustomButtonProps
  extends Omit<React.ComponentProps<typeof Pressable>, "style" | "onPress">,
    PropsWithChildren {
  children?: React.ReactNode;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  style?: any;
  textStyle?: any;
  spinnerColor?: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  onPress,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  fullWidth,
  style,
  textStyle,
  spinnerColor,
  ...pressableProps
}) => {
  const isDisabled = disabled || loading;
  const { fontSize, lineHeight } = getTextMetrics(size);

  return (
    <Pressable
      {...pressableProps}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      onPress={isDisabled ? undefined : onPress}
      style={({ pressed }) => [
        styles.base,
        fullWidth && styles.fullWidth,
        getContainerByVariant(variant),
        getSizeStyle(size),
        pressed && !isDisabled ? styles.pressed : null,
        isDisabled ? styles.disabled : null,
        style,
      ]}
      hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={spinnerColor ?? getSpinnerColor(variant)}
        />
      ) : (
        <View style={styles.row}>
          {leftIcon ? <View style={styles.iconLeft}>{leftIcon}</View> : null}
          {typeof children === "string" ? (
            <ThemedText
              style={[
                styles.text,
                {
                  fontSize,
                  lineHeight,
                },
                getTextByVariant(variant),
                textStyle,
              ]}
            >
              {children + " "}
            </ThemedText>
          ) : (
            children
          )}
          {rightIcon ? <View style={styles.iconRight}>{rightIcon}</View> : null}
        </View>
      )}
    </Pressable>
  );
};

export default React.memo(CustomButton);

const styles = StyleSheet.create({
  base: {
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  fullWidth: { alignSelf: "stretch" },
  pressed: { opacity: 0.9 },
  disabled: { opacity: 0.6 },
  row: { flexDirection: "row", alignItems: "center" },
  iconLeft: { marginRight: 8 },
  iconRight: { marginLeft: 8 },
  text: {
    fontWeight: "bold",
    textAlign: "center",
    minWidth: 0,
    includeFontPadding: true,
  },
});

function getContainerByVariant(variant: ButtonVariant) {
  switch (variant) {
    case "primary":
      return { backgroundColor: Colors.primary };
    case "danger":
      return { backgroundColor: Colors.danger };
    case "outline":
      return {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: Colors.border,
      };
    case "ghost":
    default:
      return { backgroundColor: "transparent" };
  }
}

function getTextByVariant(variant: ButtonVariant) {
  switch (variant) {
    case "primary":
      return { color: Colors.textOnPrimary };
    case "danger":
      return { color: Colors.textOnDanger };
    case "outline":
    case "ghost":
    default:
      return { color: Colors.textDefault };
  }
}

function getSizeStyle(size: ButtonSize) {
  switch (size) {
    case "sm":
      return { paddingVertical: 8, paddingHorizontal: 12 };
    case "lg":
      return { paddingVertical: 16, paddingHorizontal: 20 };
    default:
      return { paddingVertical: 12, paddingHorizontal: 16 };
  }
}

function getSpinnerColor(variant: ButtonVariant) {
  return variant === "primary"
    ? Colors.textOnPrimary
    : variant === "danger"
      ? Colors.textOnDanger
      : Colors.textDefault;
}

function getTextMetrics(size: ButtonSize) {
  const fontSize = size === "sm" ? 14 : size === "lg" ? 18 : 16;
  const lineHeight = Math.round(fontSize * 1.5);
  return { fontSize, lineHeight };
}
