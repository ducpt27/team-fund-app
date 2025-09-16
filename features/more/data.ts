import { Item } from "./types";

export const FEATURE_COLORS: any = {
  birthday: ["#FF6B6B", "#F06595"],
  profile: ["#4FACFE", "#00F2FE"],
  payroll: ["#4f86feff", "#0dbac4ff"],
  benefit: ["#fab2e6ff", "#8d73caff"],
  uniform: ["#5EE7DF", "#B490CA"],
  resign: ["#adb4c0ff", "#6B7280"],
};

export const APP_COLORS: any = {
  attendance: ["#FF9A8B", "#FF6A88"],
  oneai: ["#4FACFE", "#00F2FE"],
  review: ["#FFD570", "#FFB381"],
  accounting: ["#10DBB9", "#22C3BC"],
  tasks: ["#14A5ED", "#048BE9"],
  meeting: ["#667EEA", "#764BA2"],
  recruit: ["#3B82F6", "#1E40AF"],
  crm: ["#FA709A", "#FEE140"],
  notes: ["#FB923C", "#EA580C"],
  qa: ["#36D1DC", "#5B86E5"],
  library: ["#F093FB", "#F5576C"],
};

export const FEATURES: Item[] = [
  {
    key: "birthday",
    title: "Sinh nhật",
    icon: "gift.fill",
    colors: FEATURE_COLORS.birthday,
  },
  {
    key: "payroll",
    title: "Phiếu lương",
    icon: "doc.text.fill",
    colors: FEATURE_COLORS.payroll,
  },
  {
    key: "benefit",
    title: "Phúc lợi",
    icon: "heart.fill",
    colors: FEATURE_COLORS.benefit,
  },
  {
    key: "resign",
    title: "Nghỉ việc",
    icon: "person.badge.minus.fill",
    colors: FEATURE_COLORS.resign,
  },
];

export const APPS: Item[] = [
  { key: "review", title: "Đánh giá", icon: "star", colors: APP_COLORS.review },
  {
    key: "accounting",
    title: "Kế toán",
    icon: "chart.pie.fill",
    colors: APP_COLORS.accounting,
  },
  {
    key: "tasks",
    title: "Công việc",
    icon: "checkmark.seal.fill",
    colors: APP_COLORS.tasks,
  },
  {
    key: "meeting",
    title: "Phòng họp",
    icon: "video.fill",
    colors: APP_COLORS.meeting,
  },
  {
    key: "recruit",
    title: "Tuyển dụng",
    icon: "person.text.rectangle.fill",
    colors: APP_COLORS.recruit,
  },
  {
    key: "notes",
    title: "Ghi chú",
    icon: "note.text",
    colors: APP_COLORS.notes,
  },
  {
    key: "qa",
    title: "Q&A",
    icon: "questionmark.circle",
    colors: APP_COLORS.qa,
  },
  {
    key: "library",
    title: "Thư viện",
    icon: "book.fill",
    colors: APP_COLORS.library,
  },
];
