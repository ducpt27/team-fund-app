import { Platform, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E6F6F4" },
  scroll: {
    paddingBottom: 16,
    paddingTop: Platform.select({ ios: 40, android: 32 }),
  },
  sectionTitle: { marginBottom: 8, marginLeft: 12, marginRight: 12 },
  card: {
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  profileRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  profileTextWrap: { flex: 1 },
  profileName: { fontSize: 16, fontWeight: "700" },
  profileCompany: { fontSize: 13 },
  columnWrapper: { justifyContent: "space-between" },
  logoutCard: {
    marginHorizontal: 12,
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logoutLeft: { flexDirection: "row", alignItems: "center" },
  logoutBadge: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  logoutText: { fontSize: 15, fontWeight: "600", color: "#D92D20" },
});
