import { colors } from "@/theme/colors";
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
});
