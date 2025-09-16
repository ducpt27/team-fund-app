const tintColorLight = "#1E3A8A"; // Primary Blue
const tintColorDark = "#fff";

export const PALETTE = {
  // 🎨 Primary
  primaryBlue50: "#E0E7FF",
  primaryBlue100: "#C7D2FE",
  primaryBlue200: "#A5B4FC",
  primaryBlue300: "#818CF8",
  primaryBlue400: "#6366F1",
  primaryBlue500: "#1E3A8A", // Primary blue (trust, professional)
  primaryBlue600: "#1E40AF",
  primaryBlue700: "#1E3A8A",
  primaryBlue800: "#1E3A8A",
  primaryBlue900: "#1E293B",

  primaryGreen50: "#ECFDF5",
  primaryGreen100: "#D1FAE5",
  primaryGreen200: "#A7F3D0",
  primaryGreen300: "#6EE7B7",
  primaryGreen400: "#34D399",
  primaryGreen500: "#22C55E", // Primary green (growth, sustainability)
  primaryGreen600: "#16A34A",
  primaryGreen700: "#15803D",
  primaryGreen800: "#166534",
  primaryGreen900: "#14532D",

  // Accent
  skyBlue: "#3B82F6",
  limeGreen: "#84CC16",

  // Background
  lightGray: "#F9FAFB",
  white: "#FFFFFF",

  // Typography
  darkGray: "#111827",
  mediumGray: "#6B7280",

  // Feedback
  danger: "#ef4444",
  warning: "#f59e0b",
  success: "#22c55e",

  black: "#000000",
};

export const Colors = {
  // Chính
  primary: PALETTE.primaryBlue500,
  primaryHover: PALETTE.primaryBlue600,
  primaryActive: PALETTE.primaryBlue700,
  success: PALETTE.primaryGreen500,
  danger: PALETTE.danger,
  warning: PALETTE.warning,

  // Văn bản
  textDefault: PALETTE.darkGray,
  textMuted: PALETTE.mediumGray,
  textOnPrimary: PALETTE.white,
  textOnDanger: PALETTE.white,

  // Liên kết & nhấn
  link: PALETTE.skyBlue,
  accent: PALETTE.limeGreen,

  // Nền & viền
  border: PALETTE.primaryBlue200,
  surface: PALETTE.white,
  backgroundLight: PALETTE.lightGray,

  // Chế độ sáng / tối
  light: {
    text: PALETTE.darkGray,
    background: PALETTE.lightGray,
    tint: tintColorLight,
    icon: "#6B7280",
    tabIconDefault: "#6B7280",
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: "#ECEDEE",
    background: "#151718",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
  },
};
