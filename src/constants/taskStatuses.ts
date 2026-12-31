import { colors } from "@/../theme/colors";

export interface TaskStatus {
  label: string;
  color: string;
  bgColor: string;
  taskBgColor: string;
}

export interface TaskStatuses {
  inProgress: TaskStatus;
  notStarted: TaskStatus;
  completed: TaskStatus;
}

export const TASK_STATUSES: TaskStatuses = {
  inProgress: {
    label: "В процесі",
    color: colors.inWorkStatusColor,
    bgColor: colors.inWorkStatusColorBgText,
    taskBgColor: colors.inWorkTaskBgColor,
  },
  notStarted: {
    label: "Не розпочато",
    color: colors.notStartedStatusColor,
    bgColor: colors.notStartedStatusColorBgText,
    taskBgColor: colors.notStartedTaskBgColor,
  },
  completed: {
    label: "Виконано",
    color: colors.completedStatusColor,
    bgColor: colors.completedStatusColorBgText,
    taskBgColor: colors.completedTaskBgColor,
  },
};

export const STATUS_IN_PROGRESS = "inProgress";
export const STATUS_NOT_STARTED = "notStarted";
export const STATUS_COMPLETED = "completed";
