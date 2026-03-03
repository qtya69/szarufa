import { StyleSheet, Text, TouchableHighlight } from "react-native";


function AdvancedButton() {
    function onPressButton() {}
    return (
        <TouchableHighlight style={styles.button} onPress={onPressButton}>
            <Text style={styles.buttonText}>Számít</Text>
        </TouchableHighlight>
    );
}


const styles = StyleSheet.create({
    button: {
        backgroundColor: "lightblue",
        marginTop: 10,
        padding: 10,
        borderRadius: 3,
    },
    buttonText: {
        fontSize: 24,
        color: "#333",
        paddingLeft: 10,
        paddingRight: 10,
    },
});

export default AdvancedButton