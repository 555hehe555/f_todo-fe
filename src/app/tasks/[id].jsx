import MaterialIcons from "@react-native-vector-icons/material-icons";

import { StyleSheet, View, Text } from "react-native";
import { Link, useLocalSearchParams } from "expo-router";
import { colors } from "@/theme/colors";

export default function Detail() {
  const {
    id,
    title,
    status,

    STATUS_CONFIG,
  } = useLocalSearchParams();

  const config =
    typeof STATUS_CONFIG === "string"
      ? JSON.parse(STATUS_CONFIG)
      : STATUS_CONFIG;
  const statusInfo = config?.[status] ?? config?.notStarted ?? {};
  const isCompleted = status === "complited";

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Link href="/">
          <MaterialIcons name="arrow-back" color="#ffffff" size={24} />
        </Link>
      </View>

      <View style={styles.taskContainer}>
        <View
          key={id}
          style={[styles.task, { backgroundColor: statusInfo.bgTaskColor }]}
        >
          <View
            style={[
              styles.taskStatusLine,
              { backgroundColor: statusInfo.color },
            ]}
          />

          <View style={{ flexDirection: "column" }}>
            <Link
              href={{
                pathname: "/tasks/detail",
                params: {
                  id: id,
                  title: title,
                  status: status,

                  STATUS_CONFIG: JSON.stringify(STATUS_CONFIG),
                },
              }}
              style={[styles.taskTitle, isCompleted && styles._completedText]}
            >
              {title}
            </Link>

            <View
              style={[
                styles.taskStatusTextContainer,
                { backgroundColor: statusInfo.bgColor },
              ]}
            >
              <Text
                style={[styles.taskStatusText, { color: statusInfo.color }]}
              >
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
  task: {
    borderWidth: 1,
    borderColor: colors.taskBorder,
    borderRadius: 8,
    overflow: "hidden",
    height: 250,
    width: "90%",

    marginTop: 30,

    flexDirection: "row",
  },
  taskStatusLine: {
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

  taskStatusTextContainer: {
    alignSelf: "flex-start",
    borderRadius: 100,

    marginTop: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  taskStatusText: {
    textAlign: "center",
    textAlignVertical: "center",
  },
});
