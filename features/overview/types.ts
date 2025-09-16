export type FinanceSnapshot = {
  tongTien: number;
  tienMat: number;
  tienGui: number;
  phaiThu: number;
  phaiTra: number;   // âm hiển thị đỏ
  doanhThu: number;
  chiPhi: number;    // âm hiển thị đỏ
};

export type PeriodKey = "thisYear" | "thisQuarter" | "thisMonth";
