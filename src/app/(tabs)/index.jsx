import { StyleSheet, View, Text } from "react-native";
import { Link } from "expo-router";
import { colors } from "@/theme/colors";
import {
  TASK_STATUSES,
  STATUS_IN_PROGRESS,
  STATUS_NOT_STARTED,
  STATUS_COMPLETED,
} from "@/constants/taskStatuses";

export default function Home() {
  const tasks = [
    {
      id: "1",
      status: STATUS_IN_PROGRESS,
      title: "Винести сміття",
    },
    {
      id: "2",
      status: STATUS_NOT_STARTED,
      title: "Купити продукти",
    },
    {
      id: "3",
      status: STATUS_COMPLETED,
      title: "Прибрати кімнату",
    },
    {
      id: "4",
      status: STATUS_NOT_STARTED,
      title: "Полити квіти",
    },
  ];

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={[styles.pageTitle, styles.textWhite]}>
          Родина коваленків
        </Text>

        <View style={styles.stats}>
          <Text style={styles.textWhite}>4 учасники</Text>
          <Text style={styles.textWhite}>8 задач</Text>
        </View>
      </View>

      <View style={styles.main}>
        <View style={styles.tabs}>
          <View style={[styles.tab, styles.activeTab]}>
            <Text style={[styles.tabText, styles.activeTabText]}>Всі</Text>
          </View>
          <View style={styles.tab}>
            <Text style={styles.tabText}>Мої</Text>
          </View>
          <View style={styles.tab}>
            <Text style={styles.tabText}>Зроблені</Text>
          </View>
        </View>

        <View style={styles.tasksList}>
          {tasks.map((task) => {
            /** @type {any} */
            const statuses = TASK_STATUSES;
            const statusInfo =
              statuses[task.status] ?? TASK_STATUSES[STATUS_NOT_STARTED];
            const isCompleted = task.status === STATUS_COMPLETED;

            return (
              <View key={task.id} style={styles.taskCard}>
                <View
                  style={[styles.statusLine, { backgroundColor: statusInfo.color }]}
                />

                <View style={{ flexDirection: "column" }}>
                  <Link
                    href={{
                      pathname: "/tasks/[id]",
                      params: {
                        id: task.id,
                        title: task.title,
                        status: task.status,
                      },
                    }}
                    style={[styles.taskTitle, isCompleted && styles.completedText]}
                  >
                    {task.title}
                  </Link>

                  <View
                    style={[styles.statusBadge, { backgroundColor: statusInfo.bgColor }]}
                  >
                    <Text style={[styles.statusText, { color: statusInfo.color }]}>
                      {statusInfo.label}
                    </Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </View>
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

  root: {
    flex: 1,
    backgroundColor: colors.bgColor,
  },

  // ========= Header ========
  header: {
    width: "100%",
    padding: 15,
    backgroundColor: colors.primaryColor,
  },
  pageTitle: {
    fontSize: 24,
    paddingBottom: 10,
    fontWeight: "bold",
  },
  stats: {
    flexDirection: "row",
    color: "white",
    gap: 8,
  },

  // ====== Main ======
  // tabs
  tabs: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 20,
  },
  tab: {
    width: 100,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  tabText: {
    fontSize: 16,
  },
  activeTab: {
    backgroundColor: colors.primaryColor,
    borderRadius: 100,
  },
  activeTabText: {
    color: colors.secondaryText,
  },

  // tasks
  tasksList: {
    margin: 15,
    gap: 10,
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
