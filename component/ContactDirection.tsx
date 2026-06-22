import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Alert,
    ScrollView,
    ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRoute } from "@react-navigation/native";
import {
    collection,
    addDoc,
    Timestamp,
    query,
    where,
    getDocs,
} from "firebase/firestore";
import { db } from "../config/firebase";

export default function ContactScreen() {
    const route = useRoute();
    const params = route.params as { namec?: string; emailc?: string } | undefined;

    const email = params?.emailc || "";
    const name = params?.namec || "";

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [responses, setResponses] = useState<any[]>([]);
    const [loadingResponses, setLoadingResponses] = useState(false);

    // 🔎 GET RESPONSES WHERE email == user email
    const fetchResponses = async () => {
        try {
            setLoadingResponses(true);
            const q = query(
                collection(db, "contact"),
                where("email", "==", email)
            );
            const querySnapshot = await getDocs(q);
            const data: any[] = [];
            querySnapshot.forEach((doc) => {
                data.push({ id: doc.id, ...doc.data() });
            });
            setResponses(data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoadingResponses(false);
        }
    };

    useEffect(() => {
        if (email) fetchResponses();
    }, []);

    // 📩 SEND MESSAGE
    const sendMessage = async () => {
        if (!message.trim()) return Alert.alert("Erreur", "Veuillez écrire un message");

        try {
            setLoading(true);
            await addDoc(collection(db, "contact"), {
                email,
                name,
                message,
                createdAt: Timestamp.now(),
                response: "",
            });
            setMessage("");
            Alert.alert("Succès", "Message envoyé !");
            fetchResponses();
        } catch (err) {
            console.log(err);
            Alert.alert("Erreur", "Envoi échoué");
        } finally {
            setLoading(false);
        }
    };

    return (
        <LinearGradient
            colors={["#0f172a", "#111827", "#1f2937"]}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={{ padding: 20 }}>
                <Text style={styles.title}>Contact</Text>
                <Text style={styles.subtitle}>
                    Envoyer un message à la direction
                </Text>

                {/* CARD CONTACT */}
                <View style={styles.card}>
                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        value={email}
                        editable={false}
                        style={[styles.input, { backgroundColor: "#1f2937" }]}
                    />

                    <Text style={styles.label}>Name</Text>
                    <TextInput
                        value={name}
                        editable={false}
                        style={[styles.input, { backgroundColor: "#1f2937" }]}
                    />

                    <Text style={styles.label}>Message</Text>
                    <TextInput
                        value={message}
                        onChangeText={setMessage}
                        multiline
                        placeholder="Votre message..."
                        placeholderTextColor="#9ca3af"
                        style={[styles.input, { height: 120, textAlignVertical: "top" }]}
                    />

                    <TouchableOpacity
                        style={styles.button}
                        onPress={sendMessage}
                        disabled={loading}
                    >
                        <Text style={styles.buttonText}>
                            {loading ? "Envoi..." : "Envoyer"}
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* CARD RESPONSES */}
                <View style={[styles.card, { marginTop: 25 }]}>
                    <Text style={styles.responseTitle}>Réponses Direction</Text>

                    {loadingResponses ? (
                        <ActivityIndicator color="#22d3ee" />
                    ) : responses.length === 0 ? (
                        <Text style={styles.noResponse}>Aucun message trouvé.</Text>
                    ) : (
                        responses.map((item) => (
                            <View key={item.id} style={styles.responseBox}>
                                <Text style={styles.messageLabel}>Votre message :</Text>
                                <Text style={styles.messageText}>{item.message}</Text>

                                <Text style={styles.messageLabel}>Réponse Direction :</Text>
                                <Text style={styles.responseText}>
                                    {item.response && item.response.trim() !== ""
                                        ? item.response
                                        : "Direction vous contactera"}
                                </Text>
                            </View>
                        ))
                    )}
                </View>
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },

    title: {
        fontSize: 34,
        fontWeight: "900",
        color: "#f9fafb",
        marginBottom: 6,
        textAlign: "center",
    },

    subtitle: {
        color: "#9ca3af",
        marginBottom: 25,
        textAlign: "center",
    },

    card: {
        width: "100%",
        backgroundColor: "#111827",
        borderRadius: 22,
        padding: 22,
        marginBottom: 15,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 10,
        borderWidth: 1,
        borderColor: "#22d3ee",
    },

    label: {
        fontWeight: "700",
        marginBottom: 6,
        color: "#e5e7eb",
    },

    input: {
        borderRadius: 12,
        padding: 12,
        marginBottom: 15,
        color: "#f9fafb",
        borderWidth: 2,
        borderColor: "#22d3ee",
    },

    button: {
        backgroundColor: "#22d3ee",
        padding: 16,
        borderRadius: 14,
        alignItems: "center",
    },

    buttonText: {
        color: "#111827",
        fontWeight: "800",
        fontSize: 15,
    },

    responseTitle: {
        fontSize: 18,
        fontWeight: "800",
        marginBottom: 18,
        color: "#f9fafb",
    },

    responseBox: {
        marginBottom: 15,
        padding: 15,
        backgroundColor: "#1f2937",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#22d3ee",
    },

    messageLabel: {
        fontWeight: "700",
        marginTop: 6,
        color: "#9ca3af",
    },

    messageText: {
        marginBottom: 6,
        color: "#f9fafb",
    },

    responseText: {
        color: "#22d3ee",
        fontWeight: "700",
        marginTop: 6,
    },

    noResponse: {
        textAlign: "center",
        color: "#9ca3af",
    },
});