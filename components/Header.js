import { View, Text, StyleSheet } from "react-native";

export default function Header() {
    return (
        <View style={styles.header}>
            <Text style={styles.headerText}>Party RPG</Text>
            <Text style={styles.subHeaderText}>Gerencie sua party</Text>
        </View>
    );
}

const styles = StyleSheet.create({
  header: {
        backgroundColor: "#2C1810", 
        padding: 20,
        alignItems: "center",
        borderBottomWidth: 2,
        borderBottomColor: "#E69A28",
    },
        headerText: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#E69A28",
    },
    subHeaderText: {
        fontSize: 14,
        color: "#C5282F",   
        marginTop: 4,
    },
});