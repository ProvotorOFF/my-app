import { STYLES } from "@/tokens";
import { Animated, GestureResponderEvent, Pressable, PressableProps, StyleSheet, Text, useAnimatedValue } from "react-native";

export default function Button({ text, ...props }: PressableProps & { text: string }) {

    const animatedValue = useAnimatedValue(0);

    const color = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [STYLES.colors.orange, STYLES.colors.darkOrange]
    })

    const pressIn = (e: GestureResponderEvent) => {
        Animated.timing(animatedValue, {
            toValue: 1,
            duration: 100,
            useNativeDriver: true
        }).start()
        props.onPressIn && props.onPressIn(e)

    }

    const pressOut = (e: GestureResponderEvent) => {
        Animated.timing(animatedValue, {
            toValue: 0,
            duration: 100,
            useNativeDriver: true
        }).start()
        props.onPressOut && props.onPressOut(e)
    }


    return (
        <Pressable {...props} onPressIn={pressIn} onPressOut={pressOut}>
            <Animated.View style={{ ...styles.root, backgroundColor: color }}>
                <Text style={styles.text}>{text}</Text>
            </Animated.View >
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