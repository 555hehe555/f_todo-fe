import { colors } from "@/theme/colors";
import {
  TASK_STATUSES,
  STATUS_COMPLETED,
  STATUS_NOT_STARTED,
} from "@/constants/taskStatuses";
import { Task } from "@/types";
import { router } from "expo-router";
import { Pressable, View, StyleSheet, Text } from "react-native";

export function TaskCard({ task }: { task: Task }) {
  const statusInfo =
    TASK_STATUSES[task.statusName] ?? TASK_STATUSES[STATUS_NOT_STARTED];
  const isCompleted = task.statusName === STATUS_COMPLETED;

  return (
    <Pressable
      key={task.id}
      style={[styles.taskCard, { backgroundColor: statusInfo.bgColor }]}

      onPress={() =>
        router.push({
          pathname: "/tasks/[id]",
          params: {
            id: task.id,
            title: task.title,
            status: task.statusName,
          },
        })
      }
    >
      <View
        style={[styles.statusLine, { backgroundColor: statusInfo.color }]}
      />

      <View style={{ flexDirection: "column" }}>
        <Text style={[styles.taskTitle, isCompleted && styles.completedText]}>
          {task.title}
        </Text>

        <View
          style={[styles.statusBadge, { backgroundColor: statusInfo.bgColor }]}
        >
          <Text style={[styles.statusText, { color: statusInfo.color }]}>
            {statusInfo.label}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  textWhite: {
    color: colors.secondaryText,
  },
  textMuted: {
    color: colors.textMuted,
  },

  main: {
    flex: 1,
  },
  completedText: {
    textDecorationLine: "line-through",
    color: colors.textMuted,
  },

  taskCard: {
    borderWidth: 1,
    borderColor: colors.taskBorder,
    borderRadius: 8,
    overflow: "hidden",
    height: 100,
    flexDirection: "row",
  },
  statusLine: {
    width: 10,
    height: "100%",
    borderRadius: 10,
    marginRight: 16,
  },
  taskTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
    maxWidth: 300,
  },
  statusBadge: {
    alignSelf: "flex-start",
    borderRadius: 100,
    marginTop: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  statusText: {
    textAlign: "center",
    textAlignVertical: "center",
  },
});
