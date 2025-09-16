import Checkbox from "expo-checkbox";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface CustomCheckboxProps {
  label: string | React.ReactNode;
  value: boolean;
  onValueChange: (val: boolean) => void;
  error?: string;
}

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({
  label,
  value,
  onValueChange,
  error,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Checkbox value={value} onValueChange={onValueChange} />
        <TouchableOpacity
          style={styles.labelPress}
          onPress={() => onValueChange(!value)}
        >
          {typeof label === "string" ? (
            <Text style={styles.label}>{label}</Text>
          ) : (
            label
          )}
        </TouchableOpacity>
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};

export default CustomCheckbox;

const styles = StyleSheet.create({
  container: {},
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  labelPress: {
    flex: 1,
    flexShrink: 1,
    marginLeft: 8,
  },
  label: {
    color: "#333",
    flexWrap: "wrap",
  },
  error: {
    color: "red",
    marginTop: 2,
  },
});
