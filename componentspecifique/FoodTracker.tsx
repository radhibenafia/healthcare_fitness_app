import React, { useState } from 'react';
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    ScrollView,
} from 'react-native';
import axios from 'axios';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle } from 'react-native-svg';
import { useNavigation, useRoute } from '@react-navigation/native';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '../config/firebase';

interface FoodItem {
    name: string;
    serving_size_g: number;
    fat_total_g: number;
    carbohydrates_total_g: number;
    sugar_g: number;
    fiber_g: number;
    sodium_mg: number;
    cholesterol_mg: number;
}

const API_KEY = 'pzs2V+I6JBHSOQ8d5n9p8A==TXYbvgWps1VCnZZQ';

const CircleStat = ({
    label,
    value,
    max,
    unit,
}: {
    label: string;
    value: number;
    max: number;
    unit: string;
}) => {
    const radius = 35;
    const strokeWidth = 8;
    const circumference = 2 * Math.PI * radius;
    const percent = Math.min((value / max) * 100, 100);
    const progress = circumference - (percent / 100) * circumference;

    return (
        <View style={styles.circleContainer}>
            <Svg width={90} height={90}>
                <Circle
                    stroke="#ffffff30"
                    fill="none"
                    cx="45"
                    cy="45"
                    r={radius}
                    strokeWidth={strokeWidth}
                />
                <Circle
                    stroke="#00ffcc"
                    fill="none"
                    cx="45"
                    cy="45"
                    r={radius}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={progress}
                    strokeLinecap="round"
                    rotation="-90"
                    origin="45,45"
                />
            </Svg>

            <View style={styles.circleText}>
                <Text style={styles.circleValue}>{value}</Text>
                <Text style={styles.circleUnit}>{unit}</Text>
            </View>

            <Text style={styles.circleLabel}>{label}</Text>
        </View>
    );
};

export default function App() {
    const [query, setQuery] = useState('apple');
    const [data, setData] = useState<FoodItem[]>([]);
    const [history, setHistory] = useState<FoodItem[]>([]);
    const [loading, setLoading] = useState(false);

    const route = useRoute();
    const params = route.params as { email?: string } | undefined;
    const email = params?.email || 'anonymous';

    const today = new Date().toISOString().split('T')[0];
    const docId = `${email}_${today}`;
    const navigation = useNavigation<any>()

    // 🔎 SEARCH FOOD
    const fetchNutrition = async () => {
        try {
            setLoading(true);

            const response = await axios.get(
                `https://api.api-ninjas.com/v1/nutrition?query=${query}`,
                { headers: { 'X-Api-Key': API_KEY } }
            );

            const result = response.data;
            setData(result);

            if (result.length > 0) {
                await saveToFirestore(result[0]);
            }
        } catch (error) {
            alert('Erreur API');
        } finally {
            setLoading(false);
        }
    };

    // 💾 SAVE FOOD
    const saveToFirestore = async (food: FoodItem) => {
        try {
            const docRef = doc(db, 'Food', docId);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const existingData = docSnap.data();
                await setDoc(docRef, {
                    email: email,
                    date: today,
                    foods: [...existingData.foods, food],
                });
            } else {
                await setDoc(docRef, {
                    email: email,
                    date: today,
                    foods: [food],
                });
            }
        } catch (error) {
            console.log(error);
        }
    };

    // 📜 GET HISTORY
    const getHistory = async () => {
        try {
            setLoading(true);

            const docRef = doc(db, 'Food', docId);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const historyData = docSnap.data().foods;
                setHistory(historyData);
            } else {
                alert('Aucun repas aujourd’hui');
                setHistory([]);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <LinearGradient
            colors={["#111827", "#1f2937", "#111827"]}
            style={{ flex: 1 }}
        >
            <SafeAreaView style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={styles.container}>
                    <Text style={styles.title}>Food Tracker IA</Text>

                    <TextInput
                        placeholder="Entrer aliment"
                        placeholderTextColor="#ccc"
                        value={query}
                        onChangeText={setQuery}
                        style={styles.input}
                    />

                    <TouchableOpacity style={styles.button} onPress={fetchNutrition}>
                        <Text style={styles.btnText}>Search</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: '#0984e3' }]}
                        onPress={getHistory}
                    >
                        <Text style={styles.btnText}>Get History Today</Text>
                    </TouchableOpacity>

                    {loading && <ActivityIndicator size="large" color="#fff" />}

                    {/* 🔎 SEARCH RESULT */}
                    {data.length > 0 && (
                        <View style={styles.card}>
                            <Text style={styles.cardTitle}>
                                {data[0].name.toUpperCase()}
                            </Text>
                            <View style={styles.grid}>
                                <CircleStat label="Portion" value={data[0].serving_size_g} max={300} unit="g" />
                                <CircleStat label="Fat" value={data[0].fat_total_g} max={100} unit="g" />
                                <CircleStat label="Sodium" value={data[0].sodium_mg} max={2400} unit="mg" />
                                <CircleStat label="Cholesterol" value={data[0].cholesterol_mg} max={300} unit="mg" />
                                <CircleStat label="Carbs" value={data[0].carbohydrates_total_g} max={300} unit="g" />
                                <CircleStat label="Sugar" value={data[0].sugar_g} max={100} unit="g" />
                                <CircleStat label="Fiber" value={data[0].fiber_g} max={50} unit="g" />
                            </View>
                        </View>
                    )}

                    {/* 📜 HISTORY RESULT */}
                    {history.length > 0 &&
                        history.map((food, index) => (
                            <View key={index} style={styles.card}>
                                <Text style={styles.cardTitle}>
                                    Your meal  {food.name.toUpperCase()}
                                </Text>

                                <View style={styles.grid}>
                                    <CircleStat label="Portion" value={food.serving_size_g} max={300} unit="g" />
                                    <CircleStat label="Fat" value={food.fat_total_g} max={100} unit="g" />
                                    <CircleStat label="Sodium" value={food.sodium_mg} max={2400} unit="mg" />
                                    <CircleStat label="Cholesterol" value={food.cholesterol_mg} max={300} unit="mg" />
                                    <CircleStat label="Carbs" value={food.carbohydrates_total_g} max={300} unit="g" />
                                    <CircleStat label="Sugar" value={food.sugar_g} max={100} unit="g" />
                                    <CircleStat label="Fiber" value={food.fiber_g} max={50} unit="g" />
                                </View>
                            </View>
                        ))}
                </ScrollView>
                <View style={styles.footer}>
                    <TouchableOpacity style={styles.footerBtn} onPress={() => { navigation.navigate("ImageFood") }}>
                        <Text style={styles.footerText}>🍽️ Filter Recipes</Text>
                    </TouchableOpacity>


                </View>
            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({

    container: {
        padding: 20,
        paddingBottom: 120
    },

    title: {
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 25,
        color: "#E5E7EB",
        letterSpacing: 1,
        textAlign: "center"
    },

    input: {
        backgroundColor: "#1F2937",
        padding: 15,
        borderRadius: 14,
        color: "#F9FAFB",
        marginBottom: 15,
        borderWidth: 1,
        borderColor: "#22d3ee",
        fontSize: 15
    },

    button: {
        backgroundColor: "#22d3ee",
        padding: 15,
        borderRadius: 14,
        alignItems: "center",
        marginBottom: 15
    },

    btnText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 15
    },

    card: {

        backgroundColor: "#1f2937",
        padding: 22,
        borderRadius: 22,
        marginTop: 20,
        marginBottom: 10,

        borderLeftWidth: 6,
        borderLeftColor: "#22d3ee",

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 8,
        elevation: 6
    },

    cardTitle: {
        color: "#F9FAFB",
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center"
    },

    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between"
    },

    circleContainer: {
        width: "48%",
        alignItems: "center",
        marginBottom: 25,
        backgroundColor: "#111827",
        padding: 12,
        borderRadius: 14
    },

    circleText: {
        position: "absolute",
        top: 28,
        alignItems: "center"
    },

    circleValue: {
        color: "#F9FAFB",
        fontSize: 17,
        fontWeight: "bold"
    },

    circleUnit: {
        color: "#9CA3AF",
        fontSize: 10
    },

    circleLabel: {
        color: "#E5E7EB",
        marginTop: 6,
        fontSize: 12,
        fontWeight: "600"
    },
    footer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 100,
        backgroundColor: "#111827",
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        borderTopWidth: 1,
        borderTopColor: "#22d3ee",
        paddingBottom: 40
    },

    footerBtn: {
        alignItems: "center"
    },

    footerText: {
        color: "#E5E7EB",
        fontSize: 18,
        fontWeight: "600"
    }

});