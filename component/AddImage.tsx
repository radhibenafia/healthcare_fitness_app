import React, { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    ActivityIndicator,
    Alert,
    StyleSheet,
    Dimensions
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import { useRoute } from "@react-navigation/native";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../config/firebase";

const { width } = Dimensions.get("window");

export default function UploadImage() {
    const [image, setImage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const route = useRoute();
    const params = route.params as { namec?: string; emailc?: string };
    const email = params?.emailc || "unknown";
    const name = params?.namec || "User";

    const safeEmail = email.replace(/[@.]/g, "_");

    const pickImage = async () => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            Alert.alert("Permission requise", "Vous devez autoriser l'accès aux images.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 0.7
        });

        if (!result.canceled) uploadImage(result.assets[0].uri);
    };

    const uploadImage = async (uri: string) => {
        setLoading(true);
        try {
            const data = new FormData();
            data.append("file", { uri, type: "image/jpeg", name: `upload_${Date.now()}.jpg` } as any);
            data.append("upload_preset", "radhibn");
            data.append("folder", safeEmail);
            data.append("public_id", `img_${Date.now()}`);

            const res = await fetch("https://api.cloudinary.com/v1_1/droaunkxm/image/upload", {
                method: "POST",
                body: data
            });

            const json = await res.json();
            if (!json.secure_url) throw new Error("Upload failed");

            setImage(json.secure_url);

            // Ajouter dans Firestore
            await addDoc(collection(db, "Image"), {
                email,
                url: json.secure_url,
                createdAt: serverTimestamp()
            });

            Alert.alert("Succès", "Image envoyée et enregistrée !");
        } catch (err) {
            console.log(err);
            Alert.alert("Erreur", "Impossible d'uploader l'image.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <LinearGradient colors={["#0f172a", "#111827", "#1f2937"]} style={styles.container}>
            <Text style={styles.logo}>Hi {name} 👋</Text>
            <Text style={styles.title}>Upload Image</Text>
            <Text style={styles.subtitle}>Send image securely</Text>

            <View style={styles.card}>
                {image ? (
                    <Image source={{ uri: image }} style={styles.image} />
                ) : (
                    <Text style={{ color: "#9ca3af", marginBottom: 20 }}>Aucune image sélectionnée</Text>
                )}

                {loading ? (
                    <ActivityIndicator size="large" color="#22d3ee" style={{ marginTop: 10 }} />
                ) : (
                    <TouchableOpacity style={styles.button} onPress={pickImage}>
                        <Text style={styles.buttonText}>Choisir image</Text>
                    </TouchableOpacity>
                )}
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
    logo: { color: "#f9fafb", fontSize: 26, fontWeight: "bold", marginBottom: 10 },
    title: { color: "#f9fafb", fontSize: 34, fontWeight: "bold" },
    subtitle: { color: "#9ca3af", marginBottom: 30, fontSize: 16 },
    card: {
        width: width * 0.9,
        backgroundColor: "#111827",
        borderRadius: 22,
        padding: 25,
        alignItems: "center",
        elevation: 10,
        borderWidth: 1,
        borderColor: "#22d3ee",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
    },
    image: { width: 200, height: 200, borderRadius: 15, marginBottom: 20 },
    button: { backgroundColor: "#22d3ee", paddingVertical: 15, paddingHorizontal: 40, borderRadius: 14 },
    buttonText: { color: "#111827", fontWeight: "800", fontSize: 16 },
});