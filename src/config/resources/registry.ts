import type { ResourceConfig } from "@/types/resource";
import { attendDeviceCommandsResource } from "./attend/attend-device-command/config";
import { attendPunchesResource } from "./attend/attend-punch/config";
import { attendUsersResource } from "./attend/attend-user/config";
import { attendanceDevicesResource } from "./attend/attendance-device/config";
import { attendancePoliciesResource } from "./attend/attendance-policy/config";
import { dailyAttendancesResource } from "./attend/daily-attendance/config";
import { dailyShiftInstancesResource } from "./attend/daily-shift-instance/config";
import { deviceCommandExecutionsResource } from "./attend/device-command-execution/config";
import { punchAssignmentsResource } from "./attend/punch-assignment/config";
import { shiftAssignmentsResource } from "./attend/shift-assignment/config";
import { shiftPeriodsResource } from "./attend/shift-period/config";
import { shiftTemplatesResource } from "./attend/shift-template/config";
import { departmentsResource } from "./employee/department/config";
import { divisionsResource } from "./employee/division/config";
import { employeeAccountsResource } from "./employee/employee-account/config";
import { employeeAdjustmentsResource } from "./employee/employee-adjustment/config";
import { employeeMainAccountsResource } from "./employee/employee-main-account/config";
import { employeesResource } from "./employee/employee/config";

export const resourceRegistry: readonly ResourceConfig[] = [
  divisionsResource,
  departmentsResource,
  employeesResource,
  employeeMainAccountsResource,
  employeeAccountsResource,
  employeeAdjustmentsResource,
  attendanceDevicesResource,
  attendancePoliciesResource,
  attendUsersResource,
  attendPunchesResource,
  attendDeviceCommandsResource,
  deviceCommandExecutionsResource,
  shiftTemplatesResource,
  shiftPeriodsResource,
  shiftAssignmentsResource,
  dailyShiftInstancesResource,
  dailyAttendancesResource,
  punchAssignmentsResource,
];
