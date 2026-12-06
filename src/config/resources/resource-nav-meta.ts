import type { ResourceIdType } from "@/types/resource";

export type ResourceIconName =
  | "building"
  | "folder"
  | "users"
  | "wallet"
  | "credit-card"
  | "sliders"
  | "cpu"
  | "shield-check"
  | "user-check"
  | "fingerprint"
  | "terminal"
  | "play-circle"
  | "calendar-clock"
  | "clock"
  | "calendar-range"
  | "calendar-days"
  | "clipboard-check"
  | "link";

export type ResourceNavMeta = {
  group: string;
  order: number;
  icon: ResourceIconName;
  idType?: ResourceIdType;
};

export const resourceNavMeta: Record<string, ResourceNavMeta> = {
  divisions: {
    group: "Employee Management",
    order: 10,
    icon: "building",
  },
  departments: {
    group: "Employee Management",
    order: 20,
    icon: "folder",
  },
  employees: {
    group: "Employee Management",
    order: 30,
    icon: "users",
  },
  "employee-main-accounts": {
    group: "Employee Management",
    order: 40,
    icon: "wallet",
  },
  "employee-accounts": {
    group: "Employee Management",
    order: 50,
    icon: "credit-card",
  },
  "employee-adjustments": {
    group: "Employee Management",
    order: 60,
    icon: "sliders",
  },
  "attendance-devices": {
    group: "Attendance & Shifts",
    order: 10,
    icon: "cpu",
  },
  "attendance-policies": {
    group: "Attendance & Shifts",
    order: 20,
    icon: "shield-check",
  },
  "attend-users": {
    group: "Attendance & Shifts",
    order: 30,
    icon: "user-check",
  },
  "attend-punches": {
    group: "Attendance & Shifts",
    order: 40,
    icon: "fingerprint",
    idType: "number",
  },
  "attend-device-commands": {
    group: "Attendance & Shifts",
    order: 50,
    icon: "terminal",
  },
  "device-command-executions": {
    group: "Attendance & Shifts",
    order: 60,
    icon: "play-circle",
  },
  "shift-templates": {
    group: "Attendance & Shifts",
    order: 70,
    icon: "calendar-clock",
  },
  "shift-periods": {
    group: "Attendance & Shifts",
    order: 80,
    icon: "clock",
  },
  "shift-assignments": {
    group: "Attendance & Shifts",
    order: 90,
    icon: "calendar-range",
  },
  "daily-shift-instances": {
    group: "Attendance & Shifts",
    order: 100,
    icon: "calendar-days",
  },
  "daily-attendances": {
    group: "Attendance & Shifts",
    order: 110,
    icon: "clipboard-check",
  },
  "punch-assignments": {
    group: "Attendance & Shifts",
    order: 120,
    icon: "link",
    idType: "string",
  },
};
