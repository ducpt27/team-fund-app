import { FinanceSnapshot, PeriodKey } from "./types";

export async function fetchFinance(
  period: PeriodKey
): Promise<FinanceSnapshot> {
  // TODO: gọi API thật; hiện mock theo ảnh
  return {
    tongTien: 2007069167.82,
    tienMat: 2006857487.82,
    tienGui: 211680.0,
    phaiThu: 20653214.78,
    phaiTra: -9812497.54,
    doanhThu: 11064896.0,
    chiPhi: -12162497.54,
  };
}

export function calcLoiNhuan(s: FinanceSnapshot) {
  return (s.doanhThu + s.chiPhi) | 0
    ? s.doanhThu + s.chiPhi
    : s.doanhThu + s.chiPhi;
}
