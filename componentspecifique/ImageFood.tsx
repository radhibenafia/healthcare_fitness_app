import React, { useState } from "react";
import {
    View,
    Text,
    Image,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    TextInput,
    ActivityIndicator,
    SafeAreaView,
    ScrollView
} from "react-native";

import { AnimatedCircularProgress } from "react-native-circular-progress";

const API_KEY = "7c85a9b4b72f4236805b0866b3a3c446";

interface Recipe {
    id: number;
    title: string;
    calories: number;
    carbs: string;
    fat: string;
    protein: string;
    image: string;
}

export default function NutrientRecipesScreen() {

    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(false);

    const [minCarbs, setMinCarbs] = useState("10");
    const [maxCarbs, setMaxCarbs] = useState("50");

    const [minCalories, setMinCalories] = useState("50");
    const [maxCalories, setMaxCalories] = useState("500");

    const [minProtein, setMinProtein] = useState("10");
    const [maxProtein, setMaxProtein] = useState("100");
    const [minFat, setMinFat] = useState("10");
    const [maxFat, setMaxFat] = useState("100");



    const fetchData = async (params: string) => {

        setLoading(true);

        try {

            const url =
                `https://api.spoonacular.com/recipes/findByNutrients` +
                `?${params}` +
                `&number=5` +
                `&apiKey=${API_KEY}`;

            const response = await fetch(url);
            const data: Recipe[] = await response.json();

            setRecipes(data);

        } catch (error) {
            console.log(error);
        }

        setLoading(false);
    };

    const fetchCarbs = () =>
        fetchData(`minCarbs=${minCarbs}&maxCarbs=${maxCarbs}`);

    const fetchCalories = () =>
        fetchData(`minCalories=${minCalories}&maxCalories=${maxCalories}`);

    const fetchProtein = () =>
        fetchData(`minProtein=${minProtein}&maxProtein=${maxProtein}`);
    const fetchFat = () => {
        fetchData(`minFat=${minFat}&maxFat=${maxFat}`);
    }


    /* COMPONENT CERCLE */

    const CircleNutrition = (value: any, label: string) => {

        const numberValue = parseFloat(value) || 0;

        return (

            <View style={styles.circleContainer}>

                <AnimatedCircularProgress
                    size={80}
                    width={8}
                    fill={Math.min(numberValue, 100)}
                    tintColor="#22d3ee"
                    backgroundColor="#374151"
                    rotation={0}
                >

                    {() => (
                        <View style={{ alignItems: "center" }}>
                            <Text style={styles.circleValue}>{numberValue}</Text>
                            <Text style={styles.circleLabel}>{label}</Text>
                        </View>
                    )}

                </AnimatedCircularProgress>

            </View>

        );

    };


    return (

        <SafeAreaView style={styles.container}>

            <ScrollView showsVerticalScrollIndicator={false}>

                <Text style={styles.title}>Recipe Finder</Text>

                {/* CARBS FILTER */}

                <View style={styles.card}>

                    <Text style={styles.cardTitle}>Carbs Filter</Text>

                    <View style={styles.row}>

                        <TextInput
                            style={styles.input}
                            value={minCarbs}
                            onChangeText={setMinCarbs}
                            placeholder="Min"
                            placeholderTextColor="#94a3b8"
                            keyboardType="numeric"
                        />

                        <TextInput
                            style={styles.input}
                            value={maxCarbs}
                            onChangeText={setMaxCarbs}
                            placeholder="Max"
                            placeholderTextColor="#94a3b8"
                            keyboardType="numeric"
                        />

                    </View>

                    <TouchableOpacity
                        style={styles.button}
                        onPress={fetchCarbs}
                    >
                        <Text style={styles.buttonText}>Filter</Text>
                    </TouchableOpacity>

                </View>


                {/* CALORIES FILTER */}

                <View style={styles.card}>

                    <Text style={styles.cardTitle}>Calories Filter</Text>

                    <View style={styles.row}>

                        <TextInput
                            style={styles.input}
                            value={minCalories}
                            onChangeText={setMinCalories}
                            placeholder="Min"
                            placeholderTextColor="#94a3b8"
                            keyboardType="numeric"
                        />

                        <TextInput
                            style={styles.input}
                            value={maxCalories}
                            onChangeText={setMaxCalories}
                            placeholder="Max"
                            placeholderTextColor="#94a3b8"
                            keyboardType="numeric"
                        />

                    </View>

                    <TouchableOpacity
                        style={styles.button}
                        onPress={fetchCalories}
                    >
                        <Text style={styles.buttonText}>Filter</Text>
                    </TouchableOpacity>

                </View>


                {/* PROTEIN FILTER */}

                <View style={styles.card}>

                    <Text style={styles.cardTitle}>Protein Filter</Text>

                    <View style={styles.row}>

                        <TextInput
                            style={styles.input}
                            value={minProtein}
                            onChangeText={setMinProtein}
                            placeholder="Min"
                            placeholderTextColor="#94a3b8"
                            keyboardType="numeric"
                        />

                        <TextInput
                            style={styles.input}
                            value={maxProtein}
                            onChangeText={setMaxProtein}
                            placeholder="Max"
                            placeholderTextColor="#94a3b8"
                            keyboardType="numeric"
                        />

                    </View>

                    <TouchableOpacity
                        style={styles.button}
                        onPress={fetchProtein}
                    >
                        <Text style={styles.buttonText}>Filter</Text>
                    </TouchableOpacity>

                </View>
                {/* FAT FILTER */}
                <View style={styles.card}>

                    <Text style={styles.cardTitle}>Fat Filter</Text>

                    <View style={styles.row}>

                        <TextInput
                            style={styles.input}
                            value={minFat}
                            onChangeText={setMinFat}
                            placeholder="Min"
                            placeholderTextColor="#94a3b8"
                            keyboardType="numeric"
                        />

                        <TextInput
                            style={styles.input}
                            value={maxFat}
                            onChangeText={setMaxFat}
                            placeholder="Max"
                            placeholderTextColor="#94a3b8"
                            keyboardType="numeric"
                        />

                    </View>

                    <TouchableOpacity
                        style={styles.button}
                        onPress={fetchFat}
                    >
                        <Text style={styles.buttonText}>Filter</Text>
                    </TouchableOpacity>

                </View>


                {loading ? (

                    <ActivityIndicator size="large" color="#22d3ee" />

                ) : (

                    <FlatList
                        data={recipes}
                        keyExtractor={(item) => item.id.toString()}
                        scrollEnabled={false}

                        renderItem={({ item }) => (

                            <View style={styles.recipeCard}>

                                <Image
                                    source={{ uri: item.image }}
                                    style={styles.recipeImage}
                                />

                                <Text style={styles.recipeTitle}>
                                    {item.title}
                                </Text>

                                {/* CERCLES NUTRITION */}

                                <View style={styles.circleRow}>

                                    {CircleNutrition(item.protein, "Protein")}
                                    {CircleNutrition(item.fat, "Fat")}

                                </View>

                                <View style={styles.circleRow}>

                                    {CircleNutrition(item.calories, "Calories")}
                                    {CircleNutrition(item.carbs, "Carbs")}

                                </View>

                            </View>

                        )}

                    />

                )}

            </ScrollView>

        </SafeAreaView>

    );

}


const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#0f172a",
        padding: 20
    },

    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#e2e8f0",
        marginBottom: 20
    },

    card: {
        backgroundColor: "#1e293b",
        padding: 18,
        borderRadius: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "#22d3ee"
    },

    cardTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#f1f5f9",
        marginBottom: 10
    },

    row: {
        flexDirection: "row",
        marginBottom: 12
    },

    input: {
        flex: 1,
        backgroundColor: "#020617",
        borderRadius: 12,
        padding: 12,
        marginRight: 10,
        color: "#f1f5f9",
        borderWidth: 1,
        borderColor: "#334155"
    },

    button: {
        backgroundColor: "#22d3ee",
        padding: 14,
        borderRadius: 14,
        alignItems: "center"
    },

    buttonText: {
        color: "#020617",
        fontWeight: "bold"
    },

    recipeCard: {
        backgroundColor: "#1e293b",
        padding: 18,
        borderRadius: 18,
        marginBottom: 20
    },

    recipeTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#f8fafc",
        marginVertical: 10
    },

    recipeImage: {
        width: "100%",
        height: 160,
        borderRadius: 15
    },

    circleRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 15
    },

    circleContainer: {
        alignItems: "center",
        flex: 1
    },

    circleValue: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16
    },

    circleLabel: {
        color: "#94a3b8",
        fontSize: 12
    }

});