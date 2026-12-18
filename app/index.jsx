import { StyleSheet, View, Text, Image } from "react-native";
import { Link } from "expo-router";
import Photo from "../assets/icon.png";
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
});
