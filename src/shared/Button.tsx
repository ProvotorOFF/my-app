import { STYLES } from "@/tokens";
import { Pressable, PressableProps, StyleSheet, Text } from "react-native";

export default function Button({ text, ...props }: PressableProps & { text: string }) {
    return (
        <Pressable {...props} style={styles.root}>
            <Text style={styles.text}>{text}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    root: {
        width: "100%",
        height: 62,
        backgroundColor: STYLES.colors.orange,
        borderRadius: STYLES.buttons.radius,
        alignItems: "center",
        justifyContent: "center"
    },
    text: {
        fontWeight: STYLES.buttons.weight,
        fontSize: STYLES.buttons.fontSize,
        color: STYLES.buttons.fontColor
    }
})