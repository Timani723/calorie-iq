import { addMeal } from "@/storage/meals";
import { colors, globalStyles } from "@/styles/global";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";



export default function AddMealScreen() {
    
      const [name, SetName] = useState("");
      const [calories, SetCalories] = useState("");
      const [protein, SetProtein] = useState("");
      const [carbs, SetCarbs] = useState("");
      const [fat, SetFat] = useState("");

      const router = useRouter();

      const handleAddMeal = async () => {
        if (!name || !calories) {
          Alert.alert('Error', 'Please enter a meal name and calories.');
          return;
        }
    
        await addMeal({
          name,
          calories: Number(calories),
          protein: Number(protein) || 0,
          carbs: Number(carbs) || 0,
          fat: Number(fat) || 0,
        });
    
        SetName('');
        SetCalories('');
        SetProtein('');
        SetCarbs('');
        SetFat('');
    
        Alert.alert('Success', 'Meal added successfully!');
    
        router.push('/');
      };

        return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.title}>Add Meal</Text>

            <TextInput
            style={styles.input}
            placeholder="Meal name"
            placeholderTextColor={colors.textSecondary}
            value={name}
            onChangeText={SetName}
            />

             <TextInput
            style={styles.input}
            placeholder="Calories"
            placeholderTextColor={colors.textSecondary}
            keyboardType="numeric"
            value={calories}
            onChangeText={SetCalories}
            />

             <View style={styles.row}>
             <TextInput
            style={[styles.input, styles.rowInput]}
            placeholder="Protein (g)"
            placeholderTextColor={colors.textSecondary}
            keyboardType="numeric"
            value={protein}
            onChangeText={SetProtein}
            />

             <TextInput
            style={[styles.input, styles.rowInput]}
            placeholder="Carbs (g)"
            placeholderTextColor={colors.textSecondary}
            keyboardType="numeric"
            value={carbs}
            onChangeText={SetCarbs}
            />

             <TextInput
            style={[styles.input, styles.rowInput]}
            placeholder="Fat (g)"
            placeholderTextColor={colors.textSecondary}
            keyboardType="numeric"
            value={fat}
            onChangeText={SetFat}
            />
            </View>
            <TouchableOpacity style={styles.button} onPress={handleAddMeal}>
                <Text style={styles.buttonText}>Add Meal</Text>
            </TouchableOpacity>
            
        </View>

        )

}

const styles = StyleSheet.create({
    input: {
        backgroundColor: colors.surface,
        color: colors.textSecondary,
        padding: 16,
        borderRadius: 10,
        fontSize: 16,
        marginTop: 16
    },
    row: {
        flexDirection: 'row',
        gap: 10
    },
    rowInput: {
        flex: 1
    },
    button: {
        backgroundColor: colors.primary,
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 16
    },
    buttonText: {
        color: colors.background,
        fontSize: 16,
        fontWeight: 'bold'
    }
})