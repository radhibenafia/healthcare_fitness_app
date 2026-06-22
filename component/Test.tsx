import React, { useState } from "react";
import { SafeAreaView, View, Text, TextInput, Button, ScrollView, StyleSheet, ActivityIndicator } from "react-native";

export default function App() {
    const [prompt, setPrompt] = useState<string>("");
    const [response, setResponse] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    const callAPI = async () => {
        if (!prompt.trim()) return;

        setLoading(true);
        setError("");
        setResponse("");

        try {
            const res = await fetch(`http://192.168.100.9:8000/chat?prompt=${encodeURIComponent(prompt)}`);
            const data = await res.json();

            if (data.response) {
                setResponse(data.response);
            } else if (data.error) {
                setError(data.error);
            }
        } catch (err) {
            setError("Erreur réseau");
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Mini Studio AI</Text>

            <TextInput
                style={styles.input}
                placeholder="Pose ta question..."
                value={prompt}
                onChangeText={setPrompt}
            />

            <Button title="Envoyer" onPress={callAPI} />

            {loading && <ActivityIndicator size="large" color="#1f2937" style={{ marginTop: 20 }} />}

            {response ? (
                <ScrollView style={styles.responseContainer}>
                    <Text style={styles.responseText}>{response}</Text>
                </ScrollView>
            ) : null}

            {error ? <Text style={styles.error}>{error}</Text> : null}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#f9fafb",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
    },
    input: {
        borderWidth: 1,
        borderColor: "#d1d5db",
        borderRadius: 8,
        padding: 10,
        marginBottom: 10,
        backgroundColor: "#fff",
    },
    responseContainer: {
        marginTop: 20,
        backgroundColor: "#e5e7eb",
        padding: 10,
        borderRadius: 8,
        maxHeight: 300,
    },
    responseText: {
        fontSize: 16,
        color: "#111827",
    },
    error: {
        color: "red",
        marginTop: 10,
        fontWeight: "bold",
    },
});