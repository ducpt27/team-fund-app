// src/features/overview/FinanceCard.tsx
import { ThemedText } from "@/components/ThemedText";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { formatVND } from "@/helpers/format";
import React, { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { calcLoiNhuan, fetchFinance } from "../data";
import { FinanceSnapshot, PeriodKey } from "../types";
import Card from "./Card";

const ROWS: {
  key: keyof FinanceSnapshot;
  label: string;
  danger?: boolean;
}[] = [
  { key: "tongTien", label: "Tổng tiền" },
  { key: "tienMat", label: "Tiền mặt" },
  { key: "tienGui", label: "Tiền gửi" },
  { key: "phaiThu", label: "Phải thu" },
  {
    key: "phaiTra",
    label: "Phải trả",
    danger: true,
  },
  { key: "doanhThu", label: "Doanh thu" },
  {
    key: "chiPhi",
    label: "Chi phí",
    danger: true,
  },
];

export default function FinanceCard() {
  const [period, setPeriod] = useState<PeriodKey>("thisYear");
  const [data, setData] = useState<FinanceSnapshot | null>(null);
  const [loading, setLoading] = useState(false);

  const reload = async () => {
    setLoading(true);
    try {
      const res = await fetchFinance(period);
      setData(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [period]);

  const loiNhuan = useMemo(() => (data ? calcLoiNhuan(data) : 0), [data]);

  return (
    <Card>
      <View style={styles.header}>
        <ThemedText type="defaultSemiBold">Tình hình tài chính</ThemedText>
        <View style={styles.headerRight}>
          <Pressable onPress={() => {}} style={styles.pill}>
            <ThemedText style={{ fontSize: 12 }}>Năm nay</ThemedText>
          </Pressable>

          <Pressable
            onPress={reload}
            hitSlop={8}
            style={styles.iconBtn}
            disabled={loading}
          >
            <IconSymbol name="arrow.clockwise" size={18} color={"#4b5563"} />
          </Pressable>
        </View>
      </View>

      <View style={{ gap: 12 }}>
        {ROWS.map((row) => {
          const val = data ? data[row.key] : 0;
          const isNeg = val < 0;
          const color = row.danger && isNeg ? "#dc2626" : "#059669"; // đỏ/green
          return (
            <View key={row.key} style={styles.row}>
              <View style={styles.rowLeft}>
                <ThemedText style={styles.rowLabel}>{row.label}</ThemedText>
              </View>
              <ThemedText style={[styles.rowValue, { color }]}>
                {formatVND(val)}
              </ThemedText>
            </View>
          );
        })}
      </View>

      <View style={styles.footer}>
        <ThemedText> Tổng lợi nhuận: </ThemedText>
        <ThemedText style={{ fontWeight: "700", color: "#059669" }}>
          {formatVND(loiNhuan)}
        </ThemedText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  headerRight: { flexDirection: "row", alignItems: "center", gap: 6 },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
  },
  iconBtn: { padding: 6, borderRadius: 8 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rowLeft: { flexDirection: "row", alignItems: "center", gap: 8 },
  rowLabel: { fontSize: 14 },
  rowValue: { fontSize: 14, fontWeight: "700" },
  footer: {
    marginTop: 12,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.06)",
    flexDirection: "row",
  },
});
