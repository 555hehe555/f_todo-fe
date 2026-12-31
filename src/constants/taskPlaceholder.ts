import { Task } from "@/types";
import {
  STATUS_IN_PROGRESS,
  STATUS_NOT_STARTED,
  STATUS_COMPLETED,
} from "./taskStatuses";

export const tasks: Task[] = [
  {
    id: 1,
    statusName: STATUS_IN_PROGRESS,
    title: "Винести сміття",
  },
  {
    id: 2,
    statusName: STATUS_NOT_STARTED,
    title: "Купити продукти",
  },
  {
    id: 3,
    statusName: STATUS_COMPLETED,
    title: "Прибрати кімнату",
  },
  {
    id: 4,
    statusName: STATUS_NOT_STARTED,
    title: "Полити квіти",
  },
  {
    id: 5,
    statusName: STATUS_IN_PROGRESS,
    title: "Винести сміття",
  },
  {
    id: 6,
    statusName: STATUS_NOT_STARTED,
    title: "Купити продукти",
  },
  {
    id: 7,
    statusName: STATUS_COMPLETED,
    title: "Прибрати кімнату",
  },
  {
    id: 8,
    statusName: STATUS_NOT_STARTED,
    title: "Полити квіти",
  },
  {
    id: 9,
    statusName: STATUS_IN_PROGRESS,
    title: "Винести сміття",
  },
  {
    id: 10,
    statusName: STATUS_NOT_STARTED,
    title: "Купити продукти",
  },
  {
    id: 11,
    statusName: STATUS_COMPLETED,
    title: "Прибрати кімнату",
  },
  {
    id: 12,
    statusName: STATUS_NOT_STARTED,
    title: "Полити квіти",
  },
];
