import { colors } from "@/theme/colors";
import { spacing, borderRadius, borderWidth, fontSize } from "@/theme/tokens";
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
    borderWidth: borderWidth.hairline,
    borderColor: colors.taskBorder,
    borderRadius: borderRadius.sm,
    overflow: "hidden",
    height: 100,
    flexDirection: "row",
  },
  statusLine: {
    width: spacing.smd,
    height: "100%",
    borderRadius: borderRadius.md,
    marginRight: spacing.l,
  },
  taskTitle: {
    fontSize: fontSize.lg,
    fontWeight: "bold",
    marginTop: spacing.smd,
    maxWidth: 300,
  },
  statusBadge: {
    alignSelf: "flex-start",
    borderRadius: borderRadius.full,
    marginTop: spacing.smd,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
  },
  statusText: {
    textAlign: "center",
    textAlignVertical: "center",
  },
});
