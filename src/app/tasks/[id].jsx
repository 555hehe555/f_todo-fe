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

  const statusInfo = STATUS_CONFIG[status] ?? STATUS_CONFIG.notStarted;
  const isCompleted = status === "complited";

  return (
    <View style={styles.root}>
      <View style={styles.taskContainer}>
        <Text style={styles.taskTitle}>{title}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
