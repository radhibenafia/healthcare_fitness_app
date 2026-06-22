import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    SafeAreaView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { collection, query, onSnapshot } from "firebase/firestore";
import { db } from "../config/firebase";
import { doc, updateDoc, increment } from "firebase/firestore";

interface Live {
    id: string;
    coachname: string;
    description: string;
    isactive: boolean;
    liveUrl: string;
    nomlive: string;
    descriptiondetaille: string;
    vues: number;
}

export default function CoachLives() {
    const navigation = useNavigation<any>();
    const [lives, setLives] = useState<Live[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const q = query(collection(db, "Live"));
        const unsubscribe = onSnapshot(
            q,
            (snapshot) => {
                const data: Live[] = snapshot.docs.map((doc) => ({
                    id: doc.id,
                    coachname: doc.data().coachname,
                    description: doc.data().description,
                    isactive: doc.data().isactive,
                    liveUrl: doc.data().liveUrl,
                    nomlive: doc.data().nomlive,
                    descriptiondetaille: doc.data().descriptiondetaille,
                    vues: doc.data().vues
                }));
                setLives(data);
                setLoading(false);
            },
            (error) => {
                console.error(error);
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);
    const handlePress = async (item: Live) => {
        try {
            const liveRef = doc(db, "Live", item.id);

            await updateDoc(liveRef, {
                vues: increment(1),
            });

            navigation.navigate("Live", {
                liveUrl: item.liveUrl,
                nomLive: item.nomlive,
            });
        } catch (error) {
            console.error("Erreur update vues:", error);
        }
    };

    const renderItem = ({ item }: { item: Live }) => (
        <TouchableOpacity
            onPress={() => handlePress(item)}
            style={styles.card}
        >
            <View style={styles.cardContent}>
                <Text style={styles.nomLive}>{item.description}</Text>



                <View style={styles.row}>
                    <Text style={styles.icon}>🔥</Text>
                    <Text style={styles.text}>Coach: {item.coachname}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.icon}>⏱</Text>
                    <Text style={styles.text}>
                        {item.isactive ? "Live Active" : "Live Inactive"}
                    </Text>

                </View>
                <View style={styles.row}>
                    <Text style={styles.icon}>🏋🏻</Text>
                    <Text style={styles.text}> {item.descriptiondetaille}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    if (loading) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator size="large" color="#00e5ff" />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>LIVE WORKOUTS</Text>

            <FlatList
                data={lives}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={{ padding: 15 }}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#0f172a",
    },

    title: {
        fontSize: 26,
        fontWeight: "bold",
        color: "white",
        marginTop: 20,
        marginLeft: 20,
        marginBottom: 10,
        letterSpacing: 1,
    },

    loading: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0f172a",
    },

    card: {
        backgroundColor: "#1e293b",
        borderRadius: 20,
        marginBottom: 30,
        overflow: "hidden",

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.4,
        shadowRadius: 6,
        elevation: 6,

        borderLeftWidth: 6,
        borderLeftColor: "#22d3ee",
    },

    cardContent: {
        padding: 25,
    },

    nomLive: {
        fontSize: 25,
        fontWeight: "bold",
        color: "white",
        marginBottom: 12,
    },

    row: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 6,
    },

    icon: {
        fontSize: 20,
        marginRight: 8,
    },

    text: {
        color: "#cbd5f5",
        fontSize: 16,
    },

});