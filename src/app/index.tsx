import { Image } from "expo-image";
import { useEffect } from "react";
import { Animated, StyleSheet, Text, useAnimatedValue, View } from "react-native";
import { EdgeInsets, useSafeAreaInsets } from "react-native-safe-area-context";
import Button from "../shared/Button";
import { STYLES } from "../tokens";



export default function Index() {

  const insets = useSafeAreaInsets();
  const styles = createStyles(insets);

  const animatedValue = useAnimatedValue(-300)

  useEffect(() => {
    Animated.timing(animatedValue, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true
    }).start()
  }, [animatedValue])

  return (
    <View style={styles.container}>
      <View style={styles.background}>
        <Image source={require("../assets/bg-main.png")} style={StyleSheet.absoluteFill} />
        <View style={styles.fade} />
      </View>
      <View style={styles.startForm}>
        <Animated.Text style={{...styles.header, transform: [{ translateY: animatedValue }]}}>Одно из самых вкусных кофе в городе!</Animated.Text>
        <Text style={styles.text}>Свежие зёрна, настоящая арабика и бережная обжарка</Text>
        <Button text="Начать" />
      </View>
    </View>
  );
}

const createStyles = (insets: EdgeInsets) => StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingTop: 43,
    paddingBottom: 43 + insets.bottom,
    paddingHorizontal: 30,
    backgroundColor: "#000",
  },
  background: {
    position: "absolute",
    top: -40,
    left: 0,
    right: 0,
    height: 536
  },
  startForm: {
    width: "100%"
  },
  header: {
    fontWeight: STYLES.headers.weight,
    color: STYLES.headers.color,
    fontSize: STYLES.headers.size,
    marginBottom: 82,
    textAlign: STYLES.headers.align
  },
  text: {
    fontSize: 14,
    color: "#A9A9A9",
    textAlign: "center",
    marginBottom: 24
  },
  fade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 200,
    backgroundImage: "linear-gradient(to bottom, transparent, #000)",
  },
});
