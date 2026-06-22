import React, { useState } from "react";
import { View, Text, Button, ActivityIndicator, StyleSheet } from "react-native";
import { Audio } from "expo-av";
import * as FileSystemLegacy from "expo-file-system/legacy";
import axios from "axios";

const ASSEMBLY_AI_KEY = "apikey";

const recordingOptions: Audio.RecordingOptions = {
    android: {
        extension: ".m4a",
        outputFormat: 2, // MPEG_4
        audioEncoder: 3, // AAC
        sampleRate: 44100,
        numberOfChannels: 2,
        bitRate: 128000,
    },
    ios: {
        extension: ".caf",
        audioQuality: 0, // HIGH
        sampleRate: 44100,
        numberOfChannels: 2,
        bitRate: 128000,
        linearPCMBitDepth: 16,
        linearPCMIsBigEndian: false,
        linearPCMIsFloat: false,
    },
    web: {
        mimeType: "audio/webm",
    },
};

export default function LiveRecording() {
    const [recording, setRecording] = useState<Audio.Recording | null>(null);
    const [transcript, setTranscript] = useState("");
    const [loading, setLoading] = useState(false);

    const startRecording = async () => {
        try {
            setTranscript("");
            setLoading(true);

            const { status } = await Audio.requestPermissionsAsync();
            if (status !== "granted") {
                alert("Permission microphone requise !");
                setLoading(false);
                return;
            }

            await Audio.setAudioModeAsync({
                allowsRecordingIOS: true,
                playsInSilentModeIOS: true,
            });

            const newRecording = new Audio.Recording();
            await newRecording.prepareToRecordAsync(recordingOptions);
            await newRecording.startAsync();
            setRecording(newRecording);
            setLoading(false);
        } catch (err) {
            console.error("Erreur démarrage enregistrement :", err);
            setLoading(false);
        }
    };

    const stopRecordingAndTranscribe = async () => {
        if (!recording) return;

        try {
            setLoading(true);
            await recording.stopAndUnloadAsync();

            const uri = recording.getURI();
            if (!uri) throw new Error("Impossible de récupérer l'audio");

            // 🔹 Lire le fichier en base64 avec l'API legacy
            const base64 = await FileSystemLegacy.readAsStringAsync(uri, { encoding: "base64" });
            const arrayBuffer = Uint8Array.from(atob(base64), c => c.charCodeAt(0));

            // 🔹 Upload sur AssemblyAI
            const uploadResponse = await axios.post(
                "https://api.assemblyai.com/v2/upload",
                arrayBuffer,
                {
                    headers: {
                        authorization: ASSEMBLY_AI_KEY,
                        "content-type": "application/octet-stream",
                    },
                }
            );

            const audioUrl = uploadResponse.data.upload_url;

            // 🔹 Créer la transcription
            const transcriptResponse = await axios.post(
                "https://api.assemblyai.com/v2/transcript",
                {
                    audio_url: audioUrl,
                    language_detection: true,
                    speech_models: ["universal-3-pro", "universal-2"],
                },
                { headers: { authorization: ASSEMBLY_AI_KEY } }
            );

            const transcriptId = transcriptResponse.data.id;

            // 🔹 Polling
            let completed = false;
            while (!completed) {
                const polling = await axios.get(
                    `https://api.assemblyai.com/v2/transcript/${transcriptId}`,
                    { headers: { authorization: ASSEMBLY_AI_KEY } }
                );

                const data = polling.data;

                if (data.status === "completed") {
                    setTranscript(data.text);
                    completed = true;
                } else if (data.status === "error") {
                    throw new Error(data.error);
                } else {
                    await new Promise(r => setTimeout(r, 3000));
                }
            }
        } catch (err: any) {
            console.error("Erreur transcription :", err.message);
            setTranscript("Erreur transcription : " + err.message);
        } finally {
            setRecording(null);
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Live Speech-to-Text</Text>

            <Button
                title={recording ? "Arrêter l'enregistrement" : "Commencer l'enregistrement"}
                onPress={recording ? stopRecordingAndTranscribe : startRecording}
            />

            {loading && <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 20 }} />}

            {transcript ? (
                <View style={styles.transcriptContainer}>
                    <Text style={styles.transcriptLabel}>Transcript:</Text>
                    <Text style={styles.transcriptText}>{transcript}</Text>
                </View>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, justifyContent: "center" },
    title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
    transcriptContainer: { marginTop: 20, backgroundColor: "#e0e0e0", padding: 12, borderRadius: 8 },
    transcriptLabel: { fontWeight: "bold", marginBottom: 5 },
    transcriptText: { fontSize: 16 },
});