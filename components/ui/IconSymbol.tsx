// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolViewProps, SymbolWeight } from "expo-symbols";
import { ComponentProps } from "react";
import { OpaqueColorValue, type StyleProp, type TextStyle } from "react-native";

type SFName = SymbolViewProps["name"];
type MIName = ComponentProps<typeof MaterialIcons>["name"];

type IconMapping = Partial<Record<SFName, MIName>>;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
  "chevron.right": "chevron-right",
  "person.circle": "account-circle",
  "person.circle.fill": "account-circle",
  "gift.fill": "cake", // sinh nhật
  "person.crop.circle": "account-circle", // hồ sơ
  "doc.text.fill": "description", // phiếu lương
  "heart.fill": "favorite", // phúc lợi
  "tshirt.fill": "checkroom", // đồng phục
  "person.badge.minus.fill": "person-remove", // nghỉ việc
  // fingerprint: "fingerprint", // chấm công
  sparkles: "auto-awesome", // OneAI
  star: "star-outline", // đánh giá
  "chart.pie.fill": "pie-chart-outline", // kế toán
  "checkmark.seal.fill": "task-alt", // công việc
  "video.fill": "video-call", // phòng họp
  "person.text.rectangle.fill": "person-search", // tuyển dụng
  "seal.fill": "hub", // CRM
  "note.text": "note-alt", // ghi chú
  "questionmark.circle": "help-outline", // Q&A
  "point.topleft.down.curvedto.point.bottomright.up": "schema", // workflow
  "book.fill": "menu-book", // thư viện
  "arrow.clockwise": "refresh",
  "chart.bar.fill": "analytics",
  "square.grid.2x2.fill": "apps",
  "house.fill": "home",
  "arrow.left": "arrow-back",
} as const satisfies IconMapping;

export type IconSymbolName = keyof typeof MAPPING;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName; // chỉ cho phép các key đã map
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight; // giữ để API tương thích iOS file khác
}) {
  const material = MAPPING[name] ?? "help-outline"; // fallback
  return (
    <MaterialIcons color={color} size={size} name={material} style={style} />
  );
}
