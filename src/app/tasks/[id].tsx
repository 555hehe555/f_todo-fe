import MaterialIcons from "@react-native-vector-icons/material-icons";

import { StyleSheet, View, Text, Pressable } from "react-native";
import { router, useLocalSearchParams } from "expo-router";

import { colors } from "@/theme/colors";
import { spacing, borderRadius, borderWidth, fontSize } from "@/theme/tokens";
import {
  TASK_STATUSES,
  STATUS_NOT_STARTED,
  STATUS_COMPLETED,
} from "@/constants/taskStatuses";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TaskDetail() {
  const { id, title, status } = useLocalSearchParams<{
    id: string;
    title: string;
    status: string;
  }>();

  const statusInfo =
    TASK_STATUSES[status as keyof typeof TASK_STATUSES] ??
    TASK_STATUSES[STATUS_NOT_STARTED];

  const isCompleted = status === STATUS_COMPLETED;

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <MaterialIcons
            name="arrow-back"
            color={colors.secondaryText}
            size={24}
          />
        </Pressable>
      </View>

      <View style={styles.taskContainer}>
        <View
          key={String(id)}
          style={[styles.taskCard, { backgroundColor: statusInfo.taskBgColor }]}
        >
          <View
            style={[styles.statusLine, { backgroundColor: statusInfo.color }]}
          />

          <View style={{ flexDirection: "column" }}>
            <Text
              style={[styles.taskTitle, isCompleted && styles.completedText]}
            >
              {title}
            </Text>

            <View
              style={[
                styles.statusBadge,
                { backgroundColor: statusInfo.bgColor },
              ]}
            >
              <Text style={[styles.statusText, { color: statusInfo.color }]}>
                {statusInfo.label}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bgColor,
  },

  header: {
    backgroundColor: colors.primaryColor,
    padding: spacing.smd,
  },

  taskContainer: { alignItems: "center" },
  taskCard: {
    borderWidth: borderWidth.hairline,
    borderColor: colors.taskBorder,
    borderRadius: borderRadius.sm,
    overflow: "hidden",
    height: 250,
    width: "90%",
    marginTop: spacing.xl,
    flexDirection: "row",
  },
  statusLine: {
    width: spacing.smd,
    height: "100%",
    borderRadius: borderRadius.md,
    marginRight: spacing.l,
  },
  taskTitle: {
    fontSize: fontSize.xl,
    fontWeight: "bold",
    marginTop: spacing.smd,
    maxWidth: 300,
  },
  completedText: {
    textDecorationLine: "line-through",
    color: colors.textMuted,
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
