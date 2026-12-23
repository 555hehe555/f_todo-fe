import { Tabs } from "expo-router";
import MaterialIcons from "@react-native-vector-icons/material-icons";
import { colors } from "../../../theme/colors";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primaryColor,
        tabBarInactiveTintColor: colors.textMuted,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Задачі",
          tabBarIcon: ({ size, color }) => (
            <MaterialIcons name="task-alt" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="family"
        options={{
          title: "Сім'я",
          tabBarIcon: ({ size, color }) => (
            <MaterialIcons name="people" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
