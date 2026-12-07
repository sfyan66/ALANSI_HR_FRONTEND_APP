import type { ResourceIdType } from "@/types/resource";

export type ResourceIconName =
  | "building"
  | "folder"
  | "users"
  | "wallet"
  | "credit_card"
  | "sliders"
  | "cpu"
  | "shield_check"
  | "user_check"
  | "fingerprint"
  | "terminal"
  | "play_circle"
  | "calendar_clock"
  | "clock"
  | "calendar_range"
  | "calendar_days"
  | "clipboard_check"
  | "link";

export type ResourceGroup =
  | "Employee Management"
  | "Attendance & Shifts"
  | "Employee Attendance"
  | "Attendance Device Management";

export type ResourceNavMeta = {
  group: ResourceGroup;
  order: number;
  icon: ResourceIconName;
  href?: string;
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
  employee_main_accounts: {
    group: "Employee Management",
    order: 40,
    icon: "wallet",
  },
  employee_accounts: {
    group: "Employee Management",
    order: 50,
    icon: "credit_card",
  },
  employee_adjustments: {
    group: "Employee Management",
    order: 60,
    icon: "sliders",
  },
  attendance_devices: {
    group: "Attendance Device Management",
    order: 10,
    icon: "cpu",
  },
  attendance_policies: {
    group: "Attendance & Shifts",
    order: 20,
    icon: "shield_check",
  },
  attend_users: {
    group: "Attendance & Shifts",
    order: 30,
    icon: "user_check",
  },
  attend_punches: {
    group: "Employee Attendance",
    order: 40,
    icon: "fingerprint",
    idType: "number",
  },
  attend_device_commands: {
    group: "Attendance Device Management",
    order: 50,
    icon: "terminal",
  },
  device_command_executions: {
    group: "Attendance Device Management",
    order: 60,
    icon: "play_circle",
  },
  shift_templates: {
    group: "Attendance & Shifts",
    order: 70,
    icon: "calendar_clock",
  },
  shift_periods: {
    group: "Attendance & Shifts",
    order: 80,
    icon: "clock",
  },
  shift_assignments: {
    group: "Attendance & Shifts",
    order: 90,
    icon: "calendar_range",
  },
  daily_shift_instances: {
    group: "Attendance & Shifts",
    order: 100,
    icon: "calendar_days",
  },
  daily_attendances: {
    group: "Employee Attendance",
    order: 110,
    icon: "clipboard_check",
  },
  punch_assignments: {
    group: "Attendance & Shifts",
    order: 120,
    icon: "link",
    idType: "string",
  },
};
