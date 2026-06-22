import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    ActivityIndicator,
    Dimensions,
    TouchableOpacity
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../config/firebase";
import { useRoute, useNavigation } from "@react-navigation/native";
import { ImageBackground } from "react-native";

const { width } = Dimensions.get("window");

export default function MyDataScreen() {
    const route = useRoute();
    const navigation = useNavigation<any>();

    const { email, name } = route.params as {
        email?: string;
        name?: string;
    };

    const emailc = email || "unknown";
    const namec = name || "User";

    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [bmi, setBmi] = useState<number | null>(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const docRef = doc(db, "Form", emailc);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const formData = docSnap.data();
                setData(formData);

                // 🔥 Calcul BMI
                const heightCm = parseFloat(formData.height);
                const weightKg = parseFloat(formData.weight);

                const heightM = heightCm / 100;
                const bmiValue = weightKg / (heightM * heightM);

                setBmi(parseFloat(bmiValue.toFixed(1)));
            } else {
                alert("Data not found for email: " + emailc);
            }
        } catch (error) {
            console.log(error);
        }

        setLoading(false);
    };

    const getBmiStatus = () => {
        if (!bmi) return "";
        if (bmi < 18.5) return "Insuffisance pondérale";
        if (bmi < 25) return "Poids normal";
        if (bmi < 30) return "Surpoids";
        return "Obésité";
    };

    if (loading) {
        return (
            <View style={styles.loader}>
                <ActivityIndicator size="large" color="#5E72E4" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollContainer} contentContainerStyle={{ paddingBottom: 150 }}>
                {/* HEADER */}
                <ImageBackground
                    source={require("../assets/rain.jpg")}
                    style={styles.headerBackground}
                    resizeMode="cover"
                >
                    {/* Overlay sombre léger pour lisibilité */}
                    <View style={{ ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(23,43,77,0.4)" }} />

                    {/* Dégradé bleu foncé vers bleu clair */}
                    <LinearGradient
                        colors={["rgba(23,43,77,0.8)", "rgba(94,114,228,0.6)"]}
                        style={styles.header}
                    >
                        <Text style={styles.title}>Coach Health</Text>
                        <Text style={styles.subtitle}>Hi {namec} 👋</Text>

                        <View style={styles.scoreCard}>
                            <Text style={styles.scoreText}>Health Score</Text>
                            <Text style={styles.scoreNumber}>
                                {bmi ? Math.max(0, Math.round(100 - bmi)) : 87}
                            </Text>
                            <Text style={styles.scoreDesc}>
                                {getBmiStatus()}
                            </Text>
                        </View>
                    </LinearGradient>
                </ImageBackground>

                {/* DATA CARDS */}
                <View style={styles.cardGrid}>
                    <View style={styles.card}>
                        <Ionicons name="moon" size={24} color="#5E72E4" />
                        <Text style={styles.cardTitle}>Sleep</Text>
                        <Text style={styles.cardValue}>
                            {data?.sleepDuration} h
                        </Text>
                    </View>

                    <View style={styles.card}>
                        <Ionicons name="fitness" size={24} color="#5E72E4" />
                        <Text style={styles.cardTitle}>Sport</Text>
                        <Text style={styles.cardValue}>
                            {data?.sportDuration} min
                        </Text>
                    </View>

                    <View style={styles.card}>
                        <MaterialCommunityIcons name="human-male-height" size={24} color="#5E72E4" />
                        <Text style={styles.cardTitle}>Height</Text>
                        <Text style={styles.cardValue}>
                            {data?.height} cm
                        </Text>
                    </View>

                    <View style={styles.card}>
                        <Ionicons name="barbell" size={24} color="#5E72E4" />
                        <Text style={styles.cardTitle}>Weight</Text>
                        <Text style={styles.cardValue}>
                            {data?.weight} kg
                        </Text>
                    </View>

                    <View style={[styles.card, { width: "100%" }]}>
                        <Ionicons name="heart" size={24} color="#E63946" />
                        <Text style={styles.cardTitle}>BMI</Text>
                        <Text style={styles.cardValue}>
                            {bmi}
                        </Text>
                        <Text style={styles.smallText}>
                            {getBmiStatus()}
                        </Text>
                    </View>
                </View>

                {/* Medical */}
                <View style={styles.recommendationCard}>
                    <Text style={styles.recommendationTitle}>Medical history</Text>
                    <Text style={styles.recommendationText}>
                        {data?.medicalHistory}
                    </Text>
                </View>
                <View style={styles.recommendationCard}>
                    <Text style={styles.recommendationTitle}>Intensity</Text>
                    <Text style={styles.recommendationText}>
                        {data?.sportIntensity}
                    </Text>
                </View>
            </ScrollView>

            {/* AI Floating Button */}
            <TouchableOpacity
                style={styles.aiButton}
                onPress={() => navigation.navigate("ChatAi", { email: emailc, name: namec })}
            >
                <MaterialIcons name="smart-toy" size={28} color="#FFF" />
                <Text style={styles.aiBadge}>AI</Text>
            </TouchableOpacity>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0f172a", // fond sombre
    },
    scrollContainer: { flex: 1 },
    loader: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    headerBackground: { width: "100%" },
    header: {
        paddingTop: 60,
        paddingBottom: 40,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        overflow: "hidden",
    },
    title: { color: "#f1f5f9", fontSize: 22, fontWeight: "bold" },
    subtitle: { color: "#cbd5e1", marginTop: 5 },
    scoreCard: {
        backgroundColor: "rgba(255,255,255,0.1)",
        marginTop: 20,
        padding: 20,
        borderRadius: 20,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        borderWidth: 2,
        borderColor: "#22d3ee"
    },
    scoreText: { color: "#f1f5f9", fontSize: 16 },
    scoreNumber: { color: "#f1f5f9", fontSize: 40, fontWeight: "bold", marginVertical: 10 },
    scoreDesc: { color: "#cbd5e1" },
    cardGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", padding: 20 },
    card: {
        backgroundColor: "#1e293b", // carte sombre
        width: "48%",
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 4,
        borderWidth: 2,
        borderColor: "#22d3ee"
    },
    cardTitle: { marginTop: 8, color: "#94a3b8" },
    cardValue: { fontSize: 18, fontWeight: "bold", marginTop: 5, color: "#f1f5f9" },
    smallText: { fontSize: 12, color: "#94a3b8", marginTop: 5 },
    recommendationCard: {
        backgroundColor: "#1e293b",
        margin: 10,
        padding: 15,
        borderRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 4,
        borderWidth: 2,
        borderColor: "#22d3ee"
    },
    recommendationTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 10, color: "#f1f5f9" },
    recommendationText: { color: "#cbd5e1" },

    /* AI Button */
    aiButton: {
        position: "absolute",
        bottom: 30,
        right: 20,
        backgroundColor: "#22d3ee", // bleu vif
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: "center",
        alignItems: "center",
        elevation: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 6,
    },
    aiBadge: {
        position: "absolute",
        top: -6,
        right: -6,
        backgroundColor: "#E63946",
        color: "#FFF",
        fontSize: 12,
        fontWeight: "bold",
        width: 20,
        height: 20,
        borderRadius: 10,
        textAlign: "center",
        lineHeight: 20,
    },
});