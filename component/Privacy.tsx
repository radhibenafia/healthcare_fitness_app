import { useRoute } from "@react-navigation/native";
import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    Modal,
    ScrollView
} from "react-native";

import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../config/firebase";

export default function AboutScreen() {

    const route = useRoute();

    const { email, name } = route.params as {
        email?: string;
        name?: string;
    };

    const emailc = email || "unknown";
    const namec = name || "User";

    const [modalVisible, setModalVisible] = useState(false);
    const [rating, setRating] = useState(0);
    const [faqVisible, setFaqVisible] = useState(false);

    const submitRating = async () => {

        if (rating === 0) return;

        try {

            await setDoc(
                doc(db, "Rating", emailc),
                {
                    email: emailc,
                    name: namec,
                    rating: rating,
                    createdAt: serverTimestamp()
                }
            );

            setModalVisible(false);

        } catch (error) {
            console.log("Rating error:", error);
        }

    };

    return (

        <SafeAreaView style={styles.container}>

            <ScrollView showsVerticalScrollIndicator={false}>

                <View style={styles.logoContainer}>

                    <View style={styles.logoCircle}>
                        <Text style={styles.logoText}>VS</Text>
                    </View>

                    <Text style={styles.appName}>VitaSync</Text>
                    <Text style={styles.version}>v2.1.0</Text>

                </View>

                <View style={styles.descriptionCard}>
                    <Text style={styles.descriptionText}>
                        Your personal assistant for health and well-being.
                    </Text>
                </View>

                <Text style={styles.sectionTitle}>About</Text>

                <View style={styles.infoCard}>

                    <View style={styles.row}>
                        <Text style={styles.label}>Version</Text>
                        <Text style={styles.value}>2.1.0</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.row}>
                        <Text style={styles.label}>Developer</Text>
                        <Text style={styles.value}>VitaTeam</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.row}>
                        <Text style={styles.label}>Last Update</Text>
                        <Text style={styles.value}>March 2026</Text>
                    </View>

                </View>

                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>📷 Contact Us</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>🌐 Website</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => setModalVisible(true)}
                >
                    <Text style={styles.buttonText}>⭐ Rate App</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => setFaqVisible(true)}
                >
                    <Text style={styles.buttonText}>✅ FAQ</Text>
                </TouchableOpacity>
                <View style={styles.row}>

                </View>


            </ScrollView>

            {/* Rating Modal */}

            <Modal
                visible={modalVisible}
                transparent
                animationType="fade"
            >

                <View style={styles.modalBackground}>

                    <View style={styles.modalContainer}>

                        <Text style={styles.modalTitle}>Rate VitaSync</Text>

                        <View style={styles.starContainer}>

                            {[1, 2, 3, 4, 5].map((item) => (
                                <TouchableOpacity
                                    key={item}
                                    onPress={() => setRating(item)}
                                >
                                    <Text style={styles.star}>
                                        {item <= rating ? "⭐" : "☆"}
                                    </Text>
                                </TouchableOpacity>
                            ))}

                        </View>

                        <TouchableOpacity
                            style={styles.submitButton}
                            onPress={submitRating}
                        >

                            <Text style={styles.submitText}>
                                Submit Rating
                            </Text>

                        </TouchableOpacity>

                    </View>

                </View>

            </Modal>
            { /* FAQ Modal */}
            <Modal
                visible={faqVisible}
                transparent
                animationType="slide"
            >

                <SafeAreaView style={styles.faqContainer}>

                    <ScrollView showsVerticalScrollIndicator={false}>

                        <Text style={styles.faqTitle}>FAQ</Text>

                        <View style={styles.faqCard}>
                            <Text style={styles.faqQuestion}>❓ How to add an activity?</Text>
                            <Text style={styles.faqAnswer}>Tap the + button</Text>
                        </View>

                        <View style={styles.faqCard}>
                            <Text style={styles.faqQuestion}>❓ How to sync data?</Text>
                            <Text style={styles.faqAnswer}>Go to Settings</Text>
                        </View>

                        <View style={styles.faqCard}>
                            <Text style={styles.faqQuestion}>❓ Data security?</Text>
                            <Text style={styles.faqAnswer}>Yes, end-to-end encryption</Text>
                        </View>

                        <Text style={styles.assistTitle}>ASSISTANCE</Text>

                        <View style={styles.faqCard}>
                            <Text style={styles.faqQuestion}>📧 Email Support</Text>
                            <Text style={styles.faqAnswer}>support@vitasync.app</Text>
                        </View>

                        <View style={styles.faqCard}>
                            <Text style={styles.faqQuestion}>👥 Community Forum</Text>
                            <Text style={styles.faqAnswer}>Join the community</Text>
                        </View>

                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => setFaqVisible(false)}
                        >
                            <Text style={{ color: "white" }}>Close</Text>
                        </TouchableOpacity>

                    </ScrollView>

                </SafeAreaView>

            </Modal>

        </SafeAreaView>

    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#03132B",
        paddingHorizontal: 20
    },

    logoContainer: {
        alignItems: "center",
        marginTop: 30
    },

    logoCircle: {
        width: 90,
        height: 90,
        borderRadius: 45,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#3BA6FF",
        marginBottom: 10
    },

    logoText: {
        fontSize: 30,
        color: "white",
        fontWeight: "bold"
    },

    appName: {
        fontSize: 26,
        fontWeight: "bold",
        color: "white"
    },

    version: {
        fontSize: 16,
        color: "#3BA6FF",
        marginTop: 4
    },

    descriptionCard: {
        backgroundColor: "#0E223D",
        borderRadius: 15,
        padding: 18,
        marginTop: 25
    },

    descriptionText: {
        color: "white",
        fontSize: 15
    },

    sectionTitle: {
        marginTop: 30,
        fontSize: 20,
        color: "#4FD2FF",
        fontWeight: "bold"
    },

    infoCard: {
        marginTop: 12,
        backgroundColor: "#0E223D",
        borderRadius: 15,
        paddingHorizontal: 15
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 16
    },

    label: {
        color: "white",
        fontSize: 15
    },

    value: {
        color: "white",
        fontSize: 15
    },

    divider: {
        height: 1,
        backgroundColor: "#243B5E"
    },

    button: {
        marginTop: 10,

        backgroundColor: "#3C4E66",
        padding: 16,
        borderRadius: 12,
        alignItems: "center"
    },

    buttonText: {
        color: "#6EE6FF",
        fontSize: 16,
        fontWeight: "600"
    },

    modalBackground: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.6)"
    },

    modalContainer: {
        width: "80%",
        backgroundColor: "#0E223D",
        padding: 25,
        borderRadius: 15,
        alignItems: "center"
    },

    modalTitle: {
        color: "white",
        fontSize: 20,
        marginBottom: 20
    },

    starContainer: {
        flexDirection: "row",
        marginBottom: 20
    },

    star: {
        fontSize: 40,
        marginHorizontal: 5
    },

    submitButton: {
        backgroundColor: "#3BA6FF",
        paddingVertical: 10,
        paddingHorizontal: 25,
        borderRadius: 10
    },

    submitText: {
        color: "white",
        fontSize: 16
    },
    faqContainer: {
        flex: 1,
        backgroundColor: "#03132B",
        padding: 20
    },

    faqTitle: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#4FD2FF",
        marginBottom: 20
    },

    faqCard: {
        backgroundColor: "#0E223D",
        padding: 18,
        borderRadius: 12,
        marginBottom: 15
    },

    faqQuestion: {
        color: "#4FD2FF",
        fontSize: 16,
        fontWeight: "600"
    },

    faqAnswer: {
        color: "white",
        marginTop: 5
    },

    assistTitle: {
        color: "#4FD2FF",
        fontSize: 20,
        marginTop: 20,
        marginBottom: 10,
        fontWeight: "bold"
    },

    closeButton: {
        marginTop: 20,
        backgroundColor: "#3BA6FF",
        padding: 15,
        borderRadius: 10,
        alignItems: "center"
    }

});