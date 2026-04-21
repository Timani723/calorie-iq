

import { StyleSheet } from "react-native";

export const colors = {
    background: "#D3D3D3",
    header: "#FFFFFF",
    surface: "#c7c2c2",
    primary: "#1D4ED8",
    text: "#1D4ED8",
    textSecondary: "#252323",
    alert: "#EF4444",

};

export const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: 60,
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: colors.text,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: colors.textSecondary,
        marginTop: 30,
        marginBottom: 16,
    
    },
    empty: {
        color: colors.textSecondary,
        fontSize: 14,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    }

})