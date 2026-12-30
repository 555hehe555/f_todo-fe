import MaterialIcons from "@react-native-vector-icons/material-icons";

import { StyleSheet, View, Text } from "react-native";
import { Link, useLocalSearchParams } from "expo-router";

import { colors } from "@/../../theme/colors";
import {
  TASK_STATUSES,
  STATUS_NOT_STARTED,
  STATUS_COMPLETED,
} from "@/constants/taskStatuses";

export default function TaskDetail() {
  const { id, title, status } = useLocalSearchParams();

  const statuses = TASK_STATUSES;
  const statusInfo =
    // @ts-ignore
    statuses[String(status)] ?? TASK_STATUSES[STATUS_NOT_STARTED];
  const isCompleted = status === STATUS_COMPLETED;

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Link href="/">
          <MaterialIcons name="arrow-back" color="#ffffff" size={24} />
        </Link>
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
            <Link
              href={{
                pathname: "/tasks/[id]",
                params: {
                  id: id,
                  title: title,
                  status: status,
                },
              }}
              style={[styles.taskTitle, isCompleted && styles.completedText]}
            >
              {title}
            </Link>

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
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bgColor,
  },

  header: {
    backgroundColor: colors.primaryColor,
    padding: 10,
    paddingTop: 20,
  },

  taskContainer: { alignItems: "center" },
  taskCard: {
    borderWidth: 1,
    borderColor: colors.taskBorder,
    borderRadius: 8,
    overflow: "hidden",
    height: 250,
    width: "90%",
    marginTop: 30,
    flexDirection: "row",
  },
  statusLine: {
    width: 10,
    height: "100%",
    borderRadius: 10,
    marginRight: 16,
  },
  taskTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 10,
    maxWidth: 300,
  },
  completedText: {
    textDecorationLine: "line-through",
    color: colors.textMuted,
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
