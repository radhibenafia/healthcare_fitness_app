import React, { useState, useEffect, useRef } from 'react';
import {
    StyleSheet,
    Text,
    View,
    SafeAreaView,
    ScrollView,
    ImageBackground,
    Dimensions,
    StatusBar, TouchableOpacity
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Accelerometer } from 'expo-sensors';
import { useNavigation, useRoute } from '@react-navigation/native';
import { db } from '../config/firebase';
import { doc, getDoc, setDoc, updateDoc, increment } from 'firebase/firestore';
import Nootification from '../componentsecond/Notification';
import { Ionicons, MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";

const { width } = Dimensions.get('window');

const GOAL = 10000;
const CIRCLE_SIZE = width * 0.5;
const STROKE_WIDTH = 18;
const CIRCLE_RADIUS = (CIRCLE_SIZE / 2) - STROKE_WIDTH;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

const THEME_BLUE = '#22d3ee';
const SUCCESS_GREEN = '#22c55e';
const TEXT_DARK = '#F9FAFB';
const TEXT_MUTED = '#9CA3AF';
const BACKGROUND = '#111827';
const WHITE = '#1f2a44';

export default function App() {
    const navigation = useNavigation<any>();
    const [steps, setSteps] = useState(0);
    const [weeklySteps, setWeeklySteps] = useState<number[]>([0, 0, 0, 0, 0, 0, 0]);

    const route = useRoute();
    const params = route.params as { email?: string } | undefined;
    const email = params?.email;

    const prevMagnitude = useRef(0);
    const lastStepTime = useRef(Date.now());
    const stepThreshold = 0.4;
    const minStepInterval = 300;

    const getTodayStr = () => {
        const today = new Date();
        return today.toLocaleDateString('en-GB').replace(/\//g, '-');
    };

    const getLast7Days = () => {
        const arr = [];
        const today = new Date();
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(today.getDate() - i);
            arr.push(d.toLocaleDateString('en-GB').replace(/\//g, '-'));
        }

        return arr;
    };

    const todayStr = getTodayStr();
    const last7Days = getLast7Days();

    const loadStepsFromFirestore = async () => {
        if (!email) return;
        const docRef = doc(db, 'Count', `${email}_${todayStr}`);
        const snap = await getDoc(docRef);
        if (snap.exists()) setSteps(snap.data().count || 0);
    };

    const loadWeeklySteps = async () => {
        if (!email) return;
        const counts: number[] = [];
        for (let i = 0; i < 7; i++) {
            const docRef = doc(db, 'Count', `${email}_${last7Days[i]}`);
            const snap = await getDoc(docRef);
            counts.push(snap.exists() ? snap.data().count || 0 : 0);
        }
        setWeeklySteps(counts);
    };

    const saveStepsToFirestore = async () => {
        if (!email) return;
        const docRef = doc(db, 'Count', `${email}_${todayStr}`);
        const snap = await getDoc(docRef);

        if (snap.exists()) {
            await updateDoc(docRef, { count: increment(1) });
        } else {
            await setDoc(docRef, { email, count: 1 });
        }
    };

    useEffect(() => {
        loadStepsFromFirestore();
        loadWeeklySteps();

        const subscription = Accelerometer.addListener(accData => {
            const { x, y, z } = accData;
            const magnitude = Math.sqrt(x * x + y * y + z * z);
            const now = Date.now();

            if (
                Math.abs(magnitude - prevMagnitude.current) > stepThreshold &&
                now - lastStepTime.current > minStepInterval
            ) {
                setSteps(prev => prev + 1);
                saveStepsToFirestore();
                lastStepTime.current = now;
            }

            prevMagnitude.current = magnitude;
        });

        Accelerometer.setUpdateInterval(100);

        return () => subscription.remove();
    }, []);
    const totalWeekSteps = weeklySteps.reduce((sum, value) => sum + value, 0);
    const progressPercentage = steps / GOAL;
    const strokeDashoffset =
        CIRCLE_CIRCUMFERENCE - CIRCLE_CIRCUMFERENCE * progressPercentage;

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={BACKGROUND} />
            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* HEADER */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>🚶 Step Counter</Text>
                    <Text style={styles.sectionSubTitle}>
                        {steps.toLocaleString()} / {GOAL.toLocaleString()} steps
                    </Text>
                </View>

                {/* CIRCLE CARD */}
                <View style={styles.mainCard}>
                    <View style={styles.mainCardContent}>
                        <View style={styles.circularProgressContainer}>
                            <Svg width={CIRCLE_SIZE} height={CIRCLE_SIZE}>
                                <Circle
                                    stroke="#E2E8F0"
                                    fill="none"
                                    cx={CIRCLE_SIZE / 2}
                                    cy={CIRCLE_SIZE / 2}
                                    r={CIRCLE_RADIUS}
                                    strokeWidth={STROKE_WIDTH}
                                />
                                <Circle
                                    stroke={SUCCESS_GREEN}
                                    fill="none"
                                    cx={CIRCLE_SIZE / 2}
                                    cy={CIRCLE_SIZE / 2}
                                    r={CIRCLE_RADIUS}
                                    strokeWidth={STROKE_WIDTH}
                                    strokeDasharray={CIRCLE_CIRCUMFERENCE}
                                    strokeDashoffset={strokeDashoffset}
                                    strokeLinecap="round"
                                    transform={`rotate(-90 ${CIRCLE_SIZE / 2} ${CIRCLE_SIZE / 2})`}
                                />
                            </Svg>

                            <View style={styles.centralTextContainer}>
                                <Text style={styles.stepsText}>
                                    {steps.toLocaleString()}
                                </Text>
                                <Text style={styles.goalText}>Today</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* WEEKLY CHART */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Weekly Activity</Text>

                    <View style={styles.barsContainer}>
                        {weeklySteps.map((value, index) => (
                            <View key={index} style={styles.barColumn}>

                                <View style={styles.barTrack}>

                                    {value > 0 && (
                                        <View
                                            style={[
                                                styles.stepBadge,
                                                {
                                                    backgroundColor:
                                                        index === 6
                                                            ? SUCCESS_GREEN
                                                            : THEME_BLUE
                                                }
                                            ]}
                                        >
                                            <Text style={styles.stepBadgeText}>
                                                {value}
                                            </Text>
                                        </View>
                                    )}

                                    <View
                                        style={[
                                            styles.barFill,
                                            {
                                                height: `${Math.min(
                                                    (value / GOAL) * 100,
                                                    100
                                                )}%`,
                                                backgroundColor:
                                                    index === 6
                                                        ? SUCCESS_GREEN
                                                        : THEME_BLUE
                                            }
                                        ]}
                                    />
                                </View>

                                <Text style={styles.barLabel}>
                                    {index === 6 ? 'Today' : `-${6 - index}`}
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>
                {/* DETAILED STATS */}
                <View style={[styles.card, { marginTop: 25 }]}>
                    <Text style={styles.cardTitle}>Detailed Statistics</Text>

                    <View style={styles.statRow}>
                        <Text style={styles.statIcon}>👣</Text>
                        <View style={styles.statTextContainer}>
                            <Text style={styles.statValue}>
                                {totalWeekSteps.toLocaleString()}
                            </Text>
                            <Text style={styles.statLabel}>
                                Total steps (last 7 days)
                            </Text>
                        </View>
                    </View>
                </View>
                <View style={[styles.card, { marginTop: 25 }]}>
                    <Text style={styles.cardTitle}>Your Map</Text>


                    <Nootification />
                </View>
                {/* AI Floating Button */}

            </ScrollView>
            <TouchableOpacity
                style={styles.aiButton}
                onPress={() => navigation.navigate("ChatAi")}
            >
                <MaterialIcons name="smart-toy" size={28} color="#FFF" />
                <Text style={styles.aiBadge}>AI</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: BACKGROUND
    },

    scrollContent: {
        padding: 20,
        paddingBottom: 120
    },

    sectionHeader: {
        marginBottom: 30
    },

    sectionTitle: {
        fontSize: 26,
        fontWeight: '800',
        color: TEXT_DARK
    },

    sectionSubTitle: {
        color: TEXT_MUTED,
        marginTop: 6,
        fontSize: 15
    },

    mainCard: {
        borderRadius: 25,
        marginBottom: 30,
        backgroundColor: WHITE,

        borderLeftWidth: 6,
        borderLeftColor: "#22d3ee",

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
        elevation: 8
    },

    mainCardContent: {
        paddingVertical: 50,
        alignItems: 'center'
    },

    circularProgressContainer: {
        justifyContent: 'center',
        alignItems: 'center'
    },

    centralTextContainer: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center'
    },

    stepsText: {
        fontSize: 40,
        fontWeight: '900',
        color: TEXT_DARK
    },

    goalText: {
        marginTop: 5,
        color: TEXT_MUTED,
        fontSize: 14
    },

    card: {
        backgroundColor: WHITE,
        borderRadius: 22,
        padding: 25,
        marginTop: 10,

        borderLeftWidth: 6,
        borderLeftColor: "#22d3ee",

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 8
    },

    cardTitle: {
        fontSize: 20,
        fontWeight: '800',
        marginBottom: 25,
        color: TEXT_DARK
    },

    barsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: 220
    },

    barColumn: {
        flex: 1,
        alignItems: 'center'
    },

    barTrack: {
        flex: 1,
        width: 32,
        backgroundColor: "#111827",
        borderRadius: 15,
        justifyContent: 'flex-end',
        position: 'relative'
    },

    barFill: {
        width: '100%',
        borderRadius: 15
    },

    barLabel: {
        marginTop: 12,
        fontSize: 13,
        fontWeight: '600',
        color: TEXT_MUTED
    },

    stepBadge: {
        position: 'absolute',
        top: -35,
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 20,
        elevation: 6
    },

    stepBadgeText: {
        color: "#FFF",
        fontSize: 11,
        fontWeight: '700'
    },

    statRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        borderTopWidth: 1,
        borderTopColor: "#374151"
    },

    statIcon: {
        fontSize: 28,
        marginRight: 15
    },

    statTextContainer: {
        flex: 1
    },

    statValue: {
        fontSize: 20,
        fontWeight: '800',
        color: TEXT_DARK
    },

    statLabel: {
        fontSize: 13,
        color: TEXT_MUTED,
        marginTop: 4
    },

    aiButton: {
        position: "absolute",
        bottom: 50,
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
        elevation: 10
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