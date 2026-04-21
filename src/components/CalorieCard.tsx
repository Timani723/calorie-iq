
import { StyleSheet, Text, View } from "react-native";

type CalorieCardProps = {
    label: string;
    value: string;
    goal: string;
    color: string;

}

export function CalorieCard({ 
    label, 
    value, 
    goal, 
    color 
}: CalorieCardProps) {
    return (
        <View style={[styles.card, { borderLeftColor: color }]}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{value}</Text>
            <Text style={styles.goal}>{goal}</Text>
        </View>
    
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#818080",
        borderRadius: 12,
        padding: 16,
        width: "47%",
        borderLeftWidth: 4,
    },
    label: {
        fontSize: 14,
        color: "#fff",
    },
    value: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#134a88",
        marginTop: 4,
    },
    goal: {
        fontSize: 14,
        marginTop: 2,
        color: "#818080",
    }
})