import {
  STATUS_COMPLETED,
  STATUS_IN_PROGRESS,
  STATUS_NOT_STARTED,
} from "@/constants/taskStatuses";

export interface Task {
  id: number;
  statusName:
    | typeof STATUS_IN_PROGRESS
    | typeof STATUS_NOT_STARTED
    | typeof STATUS_COMPLETED;
  title: string;
}
