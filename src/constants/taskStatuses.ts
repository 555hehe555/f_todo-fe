import { colors } from "@/../theme/colors";

export const TASK_STATUSES = {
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
