import React, { useState, useEffect, useRef } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    SafeAreaView,
    Alert,
    StatusBar,
    ScrollView,
    AppState,
} from "react-native";
import axios from "axios";
import { Picker } from "@react-native-picker/picker";
import {
    doc,
    setDoc,
    updateDoc,
    collection,
    getDocs,
} from "firebase/firestore";
import { db } from "../config/firebase";
import { useRoute } from "@react-navigation/native";

const API_KEY = "pzs2V+I6JBHSOQ8d5n9p8A==TXYbvgWps1VCnZZQ";

interface ActivityItem {
    name: string;
    calories_per_hour: number;
}

export default function App() {
    const [activity, setActivity] = useState("running");
    const [data, setData] = useState<ActivityItem[]>([]);
    const [loading, setLoading] = useState(false);

    const [isRunning, setIsRunning] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const [currentCalories, setCurrentCalories] = useState(0);

    const [history, setHistory] = useState<any[]>([]);

    const startTimeRef = useRef<number | null>(null);
    const intervalRef = useRef<any>(null);

    const route = useRoute();
    const { email } = route.params as { email?: string };
    const emailc = email || "unknown";

    // ================= TIMER =================
    const startTimer = () => {
        if (!startTimeRef.current) {
            startTimeRef.current = Date.now();
        }

        intervalRef.current = setInterval(() => {
            if (startTimeRef.current) {
                const diff = Math.floor(
                    (Date.now() - startTimeRef.current) / 1000
                );
                setSeconds(diff);

                if (data.length > 0) {
                    const calories = Math.round(
                        (data[0].calories_per_hour / 3600) * diff
                    );
                    setCurrentCalories(calories);
                }
            }
        }, 1000);
    };

    const stopTimer = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
    };

    useEffect(() => {
        if (isRunning) {
            startTimer();
        } else {
            stopTimer();
        }

        return () => stopTimer();
    }, [isRunning]);

    // recalcul si retour background
    useEffect(() => {
        const subscription = AppState.addEventListener(
            "change",
            (nextState) => {
                if (
                    nextState === "active" &&
                    isRunning &&
                    startTimeRef.current
                ) {
                    const diff = Math.floor(
                        (Date.now() - startTimeRef.current) / 1000
                    );
                    setSeconds(diff);
                }
            }
        );

        return () => subscription.remove();
    }, [isRunning]);

    // ================= FETCH HISTORY =================
    const fetchHistory = async () => {
        const snapshot = await getDocs(collection(db, "Activity"));
        const filtered: any[] = [];

        snapshot.forEach((docSnap) => {
            if (docSnap.id.startsWith(emailc)) {
                filtered.push({
                    id: docSnap.id,
                    ...docSnap.data(),
                });
            }
        });

        setHistory(filtered.reverse());
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    // ================= FETCH API =================
    const fetchCalories = async () => {
        try {
            setLoading(true);
            const response = await axios.get(
                `https://api.api-ninjas.com/v1/caloriesburned?activity=${activity}`,
                { headers: { "X-Api-Key": API_KEY } }
            );
            setData(response.data);
        } catch {
            Alert.alert("Erreur API");
        } finally {
            setLoading(false);
        }
    };

    // ================= START =================
    const handleStart = async (item: ActivityItem) => {
        setIsRunning(true);
        startTimeRef.current = Date.now();

        const now = new Date();
        const debut = `${now.getHours()}:${now.getMinutes()}`;
        const today = `${now.getDate()}-${now.getMonth() + 1}-${now.getFullYear()}`;
        const docId = `${emailc}_${today}`;

        await setDoc(doc(db, "Activity", docId), {
            ref: docId,
            date: new Date(),
            activity: item.name,
            calories_per_hour: item.calories_per_hour,
            total_calories: 0,
            debut: debut,
            fin: "",
        });

        Alert.alert("🔥 Activité commencée !");
    };

    // ================= STOP =================
    const handleStop = async () => {
        setIsRunning(false);

        const now = new Date();
        const fin = `${now.getHours()}:${now.getMinutes()}`;
        const today = `${now.getDate()}-${now.getMonth() + 1}-${now.getFullYear()}`;
        const docId = `${emailc}_${today}`;

        await updateDoc(doc(db, "Activity", docId), {
            total_calories: currentCalories,
            fin: fin,
        });

        setSeconds(0);
        
        startTimeRef.current = null;

        fetchHistory();

        Alert.alert("🏁 Activité terminée !");
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />
            <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.header}>FITNESS TRACKER</Text>

                {/* TIMER */}
                <View style={styles.counterCard}>
                    <Text style={styles.counterTime}>
                        {Math.floor(seconds / 60)}:
                        {("0" + (seconds % 60)).slice(-2)}
                    </Text>

                    <Text style={styles.calorieText}>
                        🔥 {currentCalories} kcal
                    </Text>

                    {isRunning && (
                        <TouchableOpacity
                            style={styles.stopBtn}
                            onPress={handleStop}
                        >
                            <Text style={styles.btnText}>STOP</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* PICKER */}
                <View style={styles.pickerContainer}>
                    <Picker
                        selectedValue={activity}
                        onValueChange={(v) => setActivity(v)}
                    >
                        <Picker.Item label="Running" value="running" />
                        <Picker.Item label="Walking" value="walking" />
                        <Picker.Item label="Cycling" value="cycling" />
                        <Picker.Item label="Basketball" value="basketball" />
                        <Picker.Item label="Football" value="football" />
                        <Picker.Item label="Soccer" value="soccer" />
                        <Picker.Item label="Tennis" value="tennis" />
                        <Picker.Item label="Table Tennis" value="table tennis" />
                        <Picker.Item label="Badminton" value="badminton" />
                        <Picker.Item label="Volleyball" value="volleyball" />
                        <Picker.Item label="Aerobics" value="aerobics" />
                        <Picker.Item label="Step Aerobics" value="step aerobics" />
                        <Picker.Item label="Pilates" value="pilates" />
                        <Picker.Item label="Yoga" value="yoga" />
                        <Picker.Item label="Stretching" value="stretching" />
                        <Picker.Item label="Jump Rope" value="jump rope" />
                        <Picker.Item label="Push Ups" value="push ups" />
                        <Picker.Item label="Sit Ups" value="sit ups" />
                        <Picker.Item label="Squats" value="squats" />
                    </Picker>
                </View>

                <TouchableOpacity
                    style={styles.calculateBtn}
                    onPress={fetchCalories}
                >
                    <Text style={styles.calculateText}>CALCULATE</Text>
                </TouchableOpacity>

                {loading && <ActivityIndicator color="#5E72E4" />}

                {/* ACTIVITIES */}
                {data.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.card}
                        onPress={() => handleStart(item)}
                    >
                        <Text style={styles.activityTitle}>
                            {item.name}
                        </Text>
                        <Text style={styles.value}>
                            {item.calories_per_hour} kcal/h
                        </Text>
                    </TouchableOpacity>
                ))}

                {/* HISTORY */}
                <Text style={styles.historyTitle}>
                    WORKOUT HISTORY
                </Text>

                {history.map((item) => (

                    <View key={item.id} style={styles.historyCard}>
                        <Text style={styles.historyActivity}>
                            {item.activity}
                        </Text>
                        <Text style={styles.historyText}>
                            📅 {item.ref.split("_")[1]}
                        </Text>

                        <Text style={styles.historyText}>
                            🔥 {item.total_calories} kcal
                        </Text>

                        <Text style={styles.historyText}>
                            ⏱ {item.debut} - {item.fin || "..."}
                        </Text>

                    </View>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#1A1F36", padding: 20 },
    header: {
        color: "white",
        fontSize: 22,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
    },
    counterCard: {
        backgroundColor: "#5E72E4",
        padding: 30,
        borderRadius: 20,
        alignItems: "center",
        marginBottom: 20,
    },
    counterTime: {
        color: "white",
        fontSize: 48,
        fontWeight: "bold",
    },
    calorieText: {
        color: "#FFD700",
        marginTop: 10,
        fontWeight: "bold",
    },
    stopBtn: {
        backgroundColor: "#E74C3C",
        marginTop: 20,
        padding: 12,
        borderRadius: 30,
        paddingHorizontal: 30,
    },
    btnText: { color: "white", fontWeight: "bold" },
    pickerContainer: {
        backgroundColor: "white",
        borderRadius: 15,
        marginBottom: 15,
    },
    calculateBtn: {
        backgroundColor: "#11CDEF",
        padding: 15,
        borderRadius: 30,
        alignItems: "center",
        marginBottom: 20,
    },
    calculateText: { color: "white", fontWeight: "bold" },
    card: {
        backgroundColor: "#27293D",
        padding: 18,
        borderRadius: 20,
        marginBottom: 15,
    },
    activityTitle: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
    },
    value: {
        color: "#11CDEF",
        marginTop: 5,
        fontWeight: "bold",
    },
    historyTitle: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 30,
        marginBottom: 15,
    },
    historyCard: {
        backgroundColor: "#1F2A48",
        padding: 18,
        borderRadius: 18,
        marginBottom: 12,
        borderLeftWidth: 4,
        borderLeftColor: "#11CDEF",
    },
    historyActivity: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 5,
    },
    historyText: {
        color: "#AAA",
        fontSize: 14,
    },
});