import { StyleSheet, View, Text, FlatList } from "react-native";
import { colors } from "@/theme/colors";
import { spacing, fontSize } from "@/theme/tokens";
import { TaskCard } from "@/components/TaskCard";
import { SafeAreaView } from "react-native-safe-area-context";
import { tasks } from "@/constants/taskPlaceholder";
import { TaskFilterTab } from "@/components/TaskFilterTab";

export default function Home() {
  return (
    <SafeAreaView style={styles.root}>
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
        <TaskFilterTab />

        <FlatList
          data={tasks}
          keyExtractor={(task) => String(task.id)}
          renderItem={({ item }) => <TaskCard task={item} />}
          contentContainerStyle={styles.tasksList}

          ListEmptyComponent={
            <View style={styles.emptyTasksList}>
              <Text style={styles.emptyTasksListText}>Нічого нема</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  textWhite: {
    color: colors.secondaryText,
  },
  main: {
    flex: 1,
  },

  root: {
    flex: 1,
    backgroundColor: colors.bgColor,
  },

  // ========= Header ========
  header: {
    width: "100%",
    padding: spacing.md,
    backgroundColor: colors.primaryColor,
  },
  pageTitle: {
    fontSize: fontSize.xl,
    paddingBottom: spacing.smd,
    fontWeight: "bold",
  },
  stats: {
    flexDirection: "row",
    color: colors.secondaryText,
    gap: spacing.sm,
  },

  // ====== Main ======
  // tasks
  tasksList: {
    margin: spacing.md,
    gap: spacing.smd,
  },

  emptyTasksList: {
    width: "100%",
    flex: 1,
    marginTop: 100,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyTasksListText: {
    fontSize: fontSize.lg,
  },
});
