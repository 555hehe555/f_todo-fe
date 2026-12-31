import { colors } from "@/theme/colors";
import { spacing, borderRadius, fontSize } from "@/theme/tokens";
import { View, Text, StyleSheet } from "react-native";

export function TaskFilterTab() {
  return (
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
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: spacing.lg,
  },
  tab: {
    width: 100,
    height: spacing.xl,
    justifyContent: "center",
    alignItems: "center",
  },
  tabText: {
    fontSize: fontSize.md,
  },
  activeTab: {
    backgroundColor: colors.primaryColor,
    borderRadius: borderRadius.full,
  },
  activeTabText: {
    color: colors.secondaryText,
  },
});
