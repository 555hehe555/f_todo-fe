import { StyleSheet, View, Text } from "react-native";
import { colors } from "../theme/colors";

export default function Home() {
  return (
    <View style={styles.container}>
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
          <View style={styles.task}>
            <View
              style={[
                styles.taskStatusLine,
                { backgroundColor: colors.inWorkStatusColor },
              ]}
            />

            <View style={{ flexDirection: "column" }}>
              <Text style={styles.taskTitle}>Винести сміття</Text>
              <View
                style={[
                  styles.taskStatusTextContainer,
                  { backgroundColor: colors.inWorkStatusColorBgText },
                ]}
              >
                <Text
                  style={[
                    styles.taskStatusText,
                    { color: colors.inWorkStatusColor },
                  ]}
                >
                  В процесі
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.task}>
            <View
              style={[
                styles.taskStatusLine,
                { backgroundColor: colors.notStartedStatusColor },
              ]}
            />

            <View style={{ flexDirection: "column" }}>
              <Text style={styles.taskTitle}>Купити продукти</Text>
              <View
                style={[
                  styles.taskStatusTextContainer,
                  { backgroundColor: colors.notStartedStatusColorBgText },
                ]}
              >
                <Text
                  style={[
                    styles.taskStatusText,
                    { color: colors.notStartedStatusColor },
                  ]}
                >
                  Чекає виконання
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.task}>
            <View
              style={[
                styles.taskStatusLine,
                { backgroundColor: colors.completedStatusColor },
              ]}
            />

            <View style={{ flexDirection: "column" }}>
              <Text style={[styles.taskTitle, styles._completedText]}>
                Прибрати кімнату
              </Text>
              <View
                style={[
                  styles.taskStatusTextContainer,
                  { backgroundColor: colors.completedStatusColorBgText },
                ]}
              >
                <Text
                  style={[
                    styles.taskStatusText,
                    { color: colors.completedStatusColor },
                  ]}
                >
                  Виконано
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.task}>
            <View
              style={[
                styles.taskStatusLine,
                { backgroundColor: colors.notStartedStatusColor },
              ]}
            />

            <View style={{ flexDirection: "column" }}>
              <Text style={styles.taskTitle}>Полити квіти</Text>
              <View
                style={[
                  styles.taskStatusTextContainer,
                  { backgroundColor: colors.notStartedStatusColorBgText },
                ]}
              >
                <Text
                  style={[
                    styles.taskStatusText,
                    { color: colors.notStartedStatusColor },
                  ]}
                >
                  Чекає виконання
                </Text>
              </View>
            </View>
          </View>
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

  container: {
    flex: 1,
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
