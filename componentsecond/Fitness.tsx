import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    ActivityIndicator,
    ScrollView,
    SafeAreaView,
    StatusBar,
    Alert,
    Image,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

import {
    generate3DaysProgram,
    saveProgram,
    loadProgram,
    getExerciseImage,
} from "../services/Fitness3day";
import { MaterialIcons } from "@expo/vector-icons";

export default function FitnessScreen() {
    const navigation = useNavigation<any>();
    const [exercises, setExercises] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [programGenerated, setProgramGenerated] = useState(false);
    const [exerciseImages, setExerciseImages] = useState<{ [key: string]: string }>({});

    const route = useRoute();
    const { email, name } = route.params as {
        email?: string;
        name?: string;
    };

    const emailc = email || "unknown";
    const namec = name || "User";

    /* ================= LOAD IMAGES ================= */
    useEffect(() => {
        const loadImages = async () => {
            let images: { [key: string]: string } = {};

            for (const day of exercises) {
                for (const ex of day.exercises) {
                    const exerciseName =
                        typeof ex === "string"
                            ? ex.split(" - ")[0]
                            : ex.name;

                    if (!images[exerciseName]) {
                        const url = await getExerciseImage(exerciseName);
                        if (url) {
                            images[exerciseName] = url;
                        }
                    }
                }
            }

            setExerciseImages(images);
        };

        if (exercises.length > 0) {
            loadImages();
        }
    }, [exercises]);

    /* ================= GET PROGRAM ================= */
    const handleGenerate = async () => {
        setLoading(true);
        try {
            const program = await generate3DaysProgram();
            setExercises(program);
            setProgramGenerated(true);
        } catch {
            Alert.alert("Error", "Failed to generate program");
        }
        setLoading(false);
    };

    /* ================= SAVE ================= */
    const handleSave = async () => {
        try {
            await saveProgram(emailc, exercises);
            Alert.alert("Success", "Program saved!");
        } catch {
            Alert.alert("Error", "Save failed");
        }
    };

    /* ================= LOAD ================= */
    const handleLoad = async () => {
        setLoading(true);
        try {
            const program = await loadProgram(emailc);

            if (!program) {
                Alert.alert("No Program", "No saved program found");
            } else {
                setExercises(program);
                setProgramGenerated(true);
            }
        } catch {
            Alert.alert("Error", "Failed to load program");
        }
        setLoading(false);
    };

    const renderItem = ({ item }: any) => (
        <View style={styles.card}>
            <Text style={styles.exerciseName}>{item.day}</Text>

            {item.exercises.map((ex: any, index: number) => {
                const exerciseName =
                    typeof ex === "string"
                        ? ex.split(" - ")[0]
                        : ex.name;

                const instructions =
                    typeof ex === "string"
                        ? ex.split(" - ")[1]
                        : ex.instructions;

                return (
                    <View key={index} style={{ marginBottom: 15 }}>
                        <Text style={styles.programExerciseName}>
                            {exerciseName}
                        </Text>

                        {exerciseImages[exerciseName] && (
                            <Image
                                source={{ uri: exerciseImages[exerciseName] }}
                                style={styles.image}
                            />
                        )}

                        <Text style={styles.programInstruction}>
                            {instructions?.substring(0, 100)}...
                        </Text>
                    </View>
                );
            })}
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" />

            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.title}>
                    Welcome {namec}
                </Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleGenerate}
                >
                    <Text style={styles.buttonText}>Get Program</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.myProgramButton}
                    onPress={handleLoad}
                >
                    <Text style={styles.buttonText}>My Program</Text>
                </TouchableOpacity>

                {loading && (
                    <ActivityIndicator
                        size="large"
                        color="#5e72e4"
                        style={{ marginVertical: 20 }}
                    />
                )}

                <FlatList
                    data={exercises}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={renderItem}
                    scrollEnabled={false}
                />
            </ScrollView>

            {programGenerated && (
                <View style={styles.footer}>
                    <TouchableOpacity
                        style={styles.saveButton}
                        onPress={handleSave}
                    >
                        <Text style={styles.footerText}>
                            Save Program
                        </Text>
                    </TouchableOpacity>
                </View>
            )}
            {/* AI Floating Button */}
            <TouchableOpacity
                style={styles.aiButton}
                onPress={() => navigation.navigate("FoodTracker", { email: emailc, name: namec })}
            >
                <MaterialIcons name="smart-toy" size={28} color="#FFF" />
                <Text style={styles.aiBadge}>AI</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({

    safeArea: {
        flex: 1,
        backgroundColor: "#111827"
    },

    container: {
        padding: 20,
        paddingBottom: 150
    },

    title: {
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 25,
        color: "#E5E7EB",
        letterSpacing: 1
    },

    button: {
        backgroundColor: "#22d3ee",
        padding: 15,
        borderRadius: 14,
        alignItems: "center",
        marginBottom: 15
    },

    myProgramButton: {
        backgroundColor: "#06b6d4",
        padding: 15,
        borderRadius: 14,
        alignItems: "center",
        marginBottom: 20
    },

    buttonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16
    },

    card: {

        backgroundColor: "#1f2a44",
        padding: 20,
        borderRadius: 22,
        marginBottom: 20,

        borderLeftWidth: 6,
        borderLeftColor: "#22d3ee",

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 8,
        elevation: 6

    },

    exerciseName: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#F9FAFB",
        marginBottom: 12
    },

    programExerciseName: {
        fontSize: 15,
        fontWeight: "bold",
        color: "#E5E7EB",
        marginBottom: 4
    },

    programInstruction: {
        fontSize: 13,
        color: "#9CA3AF",
        lineHeight: 18
    },

    image: {
        width: "100%",
        height: 150,
        borderRadius: 12,
        marginVertical: 10
    },

    footer: {
        position: "absolute",
        bottom: 40,
        left: 20,
        right: 20
    },

    saveButton: {
        backgroundColor: "#22d3ee",
        padding: 18,
        borderRadius: 16,
        alignItems: "center"
    },

    footerText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold"
    },

    aiButton: {
        position: "absolute",
        bottom: 230,
        right: 10,
        backgroundColor: "#06b6d4",
        width: 65,
        height: 65,
        borderRadius: 35,
        justifyContent: "center",
        alignItems: "center",

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 8
    },

    aiBadge: {
        position: "absolute",
        top: -6,
        right: -6,
        backgroundColor: "#ef4444",
        color: "#FFF",
        fontSize: 12,
        fontWeight: "bold",
        width: 20,
        height: 20,
        borderRadius: 10,
        textAlign: "center",
        lineHeight: 20
    }

});