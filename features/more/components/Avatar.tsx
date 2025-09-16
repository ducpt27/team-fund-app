import useProfile from "@/hooks/useProfile";
import md5 from "blueimp-md5";
import { Image } from "expo-image";
import React, { memo, useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";

const Avatar = memo(({ size = 40 }: { size?: number }) => {
  const profile = useProfile();
  return (
    <RNAvatar
      name={profile?.fullname}
      emailOrUsername={profile?.username}
      uri={profile?.avatar}
      size={size}
      rounded
      maxInitials={2}
    />
  );
});

Avatar.displayName = "Avatar";
export default Avatar;

type Props = {
  /** Họ tên để lấy initials */
  name?: string | null;
  /** Email/username dùng để hash ra màu ổn định */
  emailOrUsername?: string | null;
  /** Ảnh ưu tiên hiển thị. Nếu không có sẽ fallback về initials */
  uri?: string | null;
  /** Kích thước avatar (width=height) */
  size?: number; // default 40
  /** Bo tròn (mặc định true) */
  rounded?: boolean;
  /** Số ký tự initials tối đa (mặc định 2) */
  maxInitials?: number; // default 2
  /** Override backgroundColor (nếu không muốn auto theo hash) */
  backgroundColor?: string;
  /** Override text color */
  color?: string;
  /** Font weight */
  fontWeight?: "normal" | "bold" | "600" | "700" | "800" | "900";
};

const DEFAULT_SIZE = 40;

const pickInitials = (name?: string | null, maxInitials: number = 2) => {
  if (!name) return "?";
  const parts = name.trim().replace(/\s+/g, " ").split(" ").filter(Boolean);

  if (parts.length === 0) return "?";

  // Lấy ký tự đầu từ 2 từ đầu/cuối (giống đa số app)
  const first = parts[0][0] || "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  const raw = (first + last).toUpperCase();
  return raw.slice(0, Math.max(1, maxInitials));
};

const hashToColor = (seed: string) => {
  // Dùng md5 -> lấy 6 hex đầu làm màu. Tránh màu quá tối/sáng bằng cách trộn nhẹ.
  const hex = md5(seed || "default").slice(0, 6);
  // Áp 1 chút clamp độ sáng: chuyển từng cặp hex -> int, blend về khoảng [60..200]
  const clamp = (v: number) => Math.round(60 + (v / 255) * (200 - 60));
  const r = clamp(parseInt(hex.slice(0, 2), 16));
  const g = clamp(parseInt(hex.slice(2, 4), 16));
  const b = clamp(parseInt(hex.slice(4, 6), 16));
  return `rgb(${r}, ${g}, ${b})`;
};

const RNAvatar: React.FC<Props> = memo(
  ({
    name,
    emailOrUsername,
    uri,
    size = DEFAULT_SIZE,
    rounded = true,
    maxInitials = 2,
    backgroundColor,
    color = "#fff",
    fontWeight = "700",
  }) => {
    const initials = useMemo(
      () => pickInitials(name, maxInitials),
      [name, maxInitials]
    );

    const bg = useMemo(() => {
      if (backgroundColor) return backgroundColor;
      // Ưu tiên hash từ email/username, nếu không có thì từ name
      const seed = (emailOrUsername || name || "").trim();
      return hashToColor(seed);
    }, [backgroundColor, emailOrUsername, name]);

    const borderRadius = rounded ? size / 2 : 8;

    if (uri) {
      return (
        <Image
          source={{ uri }}
          style={{ width: size, height: size, borderRadius }}
          contentFit="cover"
          transition={100}
        />
      );
    }

    return (
      <View
        style={[
          styles.container,
          {
            width: size,
            height: size,
            borderRadius,
            backgroundColor: bg,
          },
        ]}
        accessible
        accessibilityLabel={`Avatar ${name || ""}`}
      >
        <Text
          style={[
            styles.text,
            {
              fontSize: Math.round(size * 0.42),
              color,
              fontWeight,
            },
          ]}
          numberOfLines={1}
          allowFontScaling
        >
          {initials}
        </Text>
      </View>
    );
  }
);
RNAvatar.displayName = "RNAvatar";

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  text: {
    includeFontPadding: false,
    textAlignVertical: "center",
  },
});
