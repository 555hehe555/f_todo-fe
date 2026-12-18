import { StyleSheet, View, Text, Image } from "react-native";
import { Link } from "expo-router";
import Photo from "../assets/icon.png";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text>Hello, World!</Text>
      <Link href="/about">Go to About</Link>

      <Image source={Photo} style={styles.img} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  img: {
    width: 100,
    height: 100,
  },
});
