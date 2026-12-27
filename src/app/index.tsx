import { Pressable, StyleSheet, Text, View } from "react-native";
import { EdgeInsets, useSafeAreaInsets } from "react-native-safe-area-context";



export default function Index() {

  const insets = useSafeAreaInsets();
  const styles = createStyles(insets);

  return (
    <View style={styles.container}>
      <View style={styles.startForm}>
        <Text style={styles.header}>Одно из самых вкусных кофе в городе!</Text>
        <Text style={styles.text}>Свежие зёрна, настоящая арабика и бережная обжарка</Text>
        <Pressable style={styles.btn}>
          <Text style={styles.btnText}>Начать</Text>
        </Pressable>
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
    backgroundColor: "#000"
  },
  startForm: {
    width: "100%"
  },
  header: {
    fontWeight: 600,
    color: "#fff",
    fontSize: 34,
    marginBottom: 82,
    textAlign: "center"
  },
  text: {
    fontSize: 14,
    color: "#A9A9A9",
    textAlign: "center",
    marginBottom: 24
  },
  btn: {
    width: "100%",
    height: 62,
    backgroundColor: "#C67C4E",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center"
  },
  btnText: {
    fontWeight: 600,
    fontSize: 16,
    color: "#fff"
  }
});
