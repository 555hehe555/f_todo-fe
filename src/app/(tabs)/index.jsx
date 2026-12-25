import { StyleSheet, View, Text } from "react-native";
import { Link } from "expo-router";
import { colors } from "@/theme/colors";

export default function Home() {
  const data = [
    {
      status: "inWork",
      title: "Винести сміття",
    },
    {
      status: "notStarted",
      title: "Купити продукти",
    },
    {
      status: "complited",
      title: "Прибрати кімнату",
    },
    {
      status: "notStarted",
      title: "Полити квіти",
    },
  ];

  const STATUS_CONFIG = {
    inWork: {
      label: "В процесі",
      color: colors.inWorkStatusColor,
      bgColor: colors.inWorkStatusColorBgText,
      bgTaskColor: colors.inWorkTaskBgColor,
    },
    notStarted: {
      label: "Не розпочато",
      color: colors.notStartedStatusColor,
      bgColor: colors.notStartedStatusColorBgText,
      bgTaskColor: colors.notStartedTaskBgColor,
    },
    complited: {
      label: "Виконано",
      color: colors.completedStatusColor,
      bgColor: colors.completedStatusColorBgText,
      bgTaskColor: colors.completedTaskBgColor,
    },
  };

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={[styles.titlePage, styles._whiteText]}>
          Родина коваленків
        </Text>

        <View style={styles.elseData}>
          <Text style={styles._whiteText}>4 учасники</Text>
          <Text style={styles._whiteText}>8 задач</Text>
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

        <View style={styles.tasks}>
          {data.map((task, index) => {
            const statusInfo =
              STATUS_CONFIG[task.status] ?? STATUS_CONFIG.notStarted;
            const isCompleted = task.status === "complited";

            return (
              <View
                key={task.id ?? index}
                style={[
                  styles.task,
                  { backgroundColor: statusInfo.bgTaskColor },
                ]}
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
                        id: task.id ?? index,
                        title: task.title,
                        status: task.status,

                        STATUS_CONFIG: JSON.stringify(STATUS_CONFIG),
                      },
                    }}
                    style={[
                      styles.taskTitle,
                      isCompleted && styles._completedText,
                    ]}
                  >
                    {task.title}
                  </Link>

                  <View
                    style={[
                      styles.taskStatusTextContainer,
                      { backgroundColor: statusInfo.bgColor },
                    ]}
                  >
                    <Text
                      style={[
                        styles.taskStatusText,
                        { color: statusInfo.color },
                      ]}
                    >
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
  _whiteText: {
    color: colors.secondaryText,
  },
  _mutedText: {
    color: colors.textMuted,
  },
  _completedText: {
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
  titlePage: {
    fontSize: 24,
    paddingBottom: 10,
    fontWeight: "bold",
  },

  elseData: {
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
  tasks: {
    margin: 15,
    gap: 10,
  },

  task: {
    borderWidth: 1,
    borderColor: colors.taskBorder,
    borderRadius: 8,
    overflow: "hidden",
    height: 100,

    flexDirection: "row",
  },
  taskStatusLine: {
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
