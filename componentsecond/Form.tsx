import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
    ScrollView,
    Modal,
    FlatList
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { doc, setDoc } from "firebase/firestore";
import { db } from "../config/firebase";
import { useNavigation, useRoute } from '@react-navigation/native';

const { width } = Dimensions.get('window');

export default function HealthFormScreen() {
    const navigation = useNavigation<any>();
    const route = useRoute();

    const { email, name } = route.params as { email?: string; name?: string; };

    const emailc = email || "unknown";
    const namec = name || "User";

    // -- States des champs --
    const [sleepQuality, setSleepQuality] = useState("");
    const [sleepDuration, setSleepDuration] = useState("");
    const [sportType, setSportType] = useState("");
    const [sportDuration, setSportDuration] = useState("");
    const [sportIntensity, setSportIntensity] = useState("");
    const [medicalHistory, setMedicalHistory] = useState("");
    const [heightValue, setHeightValue] = useState("");
    const [weightValue, setWeightValue] = useState("");

    const [loading, setLoading] = useState(false);

    // -- Modal pour sélectionner --
    const [modalVisible, setModalVisible] = useState(false);
    const [modalOptions, setModalOptions] = useState<string[]>([]);
    const [modalSetter, setModalSetter] = useState<(value: string) => void>(() => { });

    const openModal = (options: string[], setter: (value: string) => void) => {
        setModalOptions(options);
        setModalSetter(() => setter);
        setModalVisible(true);
    };

    const handleSelect = (value: string) => {
        modalSetter(value);
        setModalVisible(false);
    };

    // -- Soumission --
    const handleSubmit = async () => {
        if (!sleepQuality || !sleepDuration || !sportType || !heightValue || !weightValue) {
            alert("Please fill required fields");
            return;
        }
        if (emailc === "unknown") {
            alert("User email not found");
            return;
        }

        setLoading(true);
        try {
            await setDoc(
                doc(db, "Form", emailc),
                {
                    name: namec,
                    email: emailc,
                    sleepQuality,
                    sleepDuration,
                    sportType,
                    sportDuration,
                    sportIntensity,
                    medicalHistory,
                    height: heightValue,
                    weight: weightValue,
                    createdAt: new Date()
                }
            );
            alert("Health data saved successfully ✅");
        } catch (error) {
            console.log(error);
            alert("Error saving data");
        }
        setLoading(false);
    };

    const handleMyData = () => {
        navigation.navigate('Dataform', { email: emailc, name: namec });
    };

    return (
        <View style={styles.container}>
            {/* Background */}
            <View style={styles.backgroundContainer}>
                <View style={styles.circle1} />
                <View style={styles.circle2} />
            </View>

            <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.formContainer}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.card}>
                        <Text style={styles.classicTitle}>Health Form - {namec}</Text>

                        {/* Sleep Quality - Select */}
                        <TouchableOpacity
                            style={styles.inputContainer}
                            onPress={() => openModal(["Good", "Medium", "Bad"], setSleepQuality)}
                        >
                            <Ionicons name="moon" size={18} color="#ADB5BD" style={styles.inputIcon} />
                            <Text style={[styles.input, { color: sleepQuality ? '#32325D' : '#ADB5BD' }]}>
                                {sleepQuality || "Sleep Quality"}
                            </Text>
                        </TouchableOpacity>

                        {/* Sleep Duration - Number */}
                        <View style={styles.inputContainer}>
                            <Ionicons name="time" size={18} color="#ADB5BD" style={styles.inputIcon} />
                            <TextInput
                                placeholder="Sleep Duration (hours)"
                                style={styles.input}
                                keyboardType="numeric"
                                placeholderTextColor="#ADB5BD"
                                value={sleepDuration}
                                onChangeText={setSleepDuration}
                            />
                        </View>

                        {/* Sport Type - Select */}
                        <TouchableOpacity
                            style={styles.inputContainer}
                            onPress={() => openModal(["Running", "Cycling", "Swimming", "Yoga"], setSportType)}
                        >
                            <Ionicons name="fitness" size={18} color="#ADB5BD" style={styles.inputIcon} />
                            <Text style={[styles.input, { color: sportType ? '#32325D' : '#ADB5BD' }]}>
                                {sportType || "Sport Type"}
                            </Text>
                        </TouchableOpacity>

                        {/* Sport Duration - Number */}
                        <View style={styles.inputContainer}>
                            <Ionicons name="stopwatch" size={18} color="#ADB5BD" style={styles.inputIcon} />
                            <TextInput
                                placeholder="Sport Duration (minutes)"
                                style={styles.input}
                                keyboardType="numeric"
                                placeholderTextColor="#ADB5BD"
                                value={sportDuration}
                                onChangeText={setSportDuration}
                            />
                        </View>

                        {/* Sport Intensity - Select */}
                        <TouchableOpacity
                            style={styles.inputContainer}
                            onPress={() => openModal(["Low", "Medium", "High"], setSportIntensity)}
                        >
                            <Ionicons name="pulse" size={18} color="#ADB5BD" style={styles.inputIcon} />
                            <Text style={[styles.input, { color: sportIntensity ? '#32325D' : '#ADB5BD' }]}>
                                {sportIntensity || "Sport Intensity"}
                            </Text>
                        </TouchableOpacity>

                        {/* Medical History - Select */}
                        <TouchableOpacity
                            style={styles.inputContainer}
                            onPress={() => openModal(["None", "Diabetes", "Hypertension", "Other"], setMedicalHistory)}
                        >
                            <Ionicons name="medkit" size={18} color="#ADB5BD" style={styles.inputIcon} />
                            <Text style={[styles.input, { color: medicalHistory ? '#32325D' : '#ADB5BD' }]}>
                                {medicalHistory || "Medical History"}
                            </Text>
                        </TouchableOpacity>

                        {/* Height - Number */}
                        <View style={styles.inputContainer}>
                            <Ionicons name="resize" size={18} color="#ADB5BD" style={styles.inputIcon} />
                            <TextInput
                                placeholder="Height (cm)"
                                style={styles.input}
                                keyboardType="numeric"
                                placeholderTextColor="#ADB5BD"
                                value={heightValue}
                                onChangeText={setHeightValue}
                            />
                        </View>

                        {/* Weight - Number */}
                        <View style={styles.inputContainer}>
                            <Ionicons name="barbell" size={18} color="#ADB5BD" style={styles.inputIcon} />
                            <TextInput
                                placeholder="Weight (kg)"
                                style={styles.input}
                                keyboardType="numeric"
                                placeholderTextColor="#ADB5BD"
                                value={weightValue}
                                onChangeText={setWeightValue}
                            />
                        </View>

                        {/* Save Button */}
                        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
                            {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.btnText}>SAVE HEALTH DATA</Text>}
                        </TouchableOpacity>

                        {/* My Data Button */}
                        <TouchableOpacity style={styles.myDataBtn} onPress={handleMyData}>
                            <Text style={styles.myDataText}>MY DATA</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            {/* Modal Select */}
            <Modal transparent visible={modalVisible} animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <FlatList
                            data={modalOptions}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => (
                                <TouchableOpacity style={styles.modalItem} onPress={() => handleSelect(item)}>
                                    <Text style={styles.modalText}>{item}</Text>
                                </TouchableOpacity>
                            )}
                        />
                        <TouchableOpacity style={styles.modalClose} onPress={() => setModalVisible(false)}>
                            <Text style={{ color: '#5E72E4', fontWeight: 'bold' }}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0f172a' }, // fond sombre
    backgroundContainer: { ...StyleSheet.absoluteFillObject, overflow: 'hidden' },
    circle1: { width: 300, height: 300, borderRadius: 150, backgroundColor: 'rgba(255,255,255,0.06)', position: 'absolute', top: -50, left: -50 },
    circle2: { width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.06)', position: 'absolute', bottom: 50, right: -30 },
    formContainer: { flex: 1, justifyContent: 'center', paddingHorizontal: 20 },
    card: { width: '100%', backgroundColor: '#1e293b', borderRadius: 16, padding: 20, elevation: 10, marginVertical: 40, shadowColor: '#000', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.3, shadowRadius: 8 },
    classicTitle: { textAlign: 'center', color: '#f1f5f9', marginBottom: 20, fontSize: 16, fontWeight: '600' },
    inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0f172a', borderRadius: 12, marginBottom: 15, paddingHorizontal: 15, height: 50, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, borderWidth: 2, borderColor: '#22d3ee' },
    inputIcon: { marginRight: 10, color: '#94a3b8' },
    input: { flex: 1, color: '#f1f5f9' },
    submitBtn: { backgroundColor: '#22d3ee', paddingVertical: 15, borderRadius: 12, alignItems: 'center', elevation: 3, marginTop: 10 },
    btnText: { color: '#0f172a', fontWeight: 'bold', fontSize: 14 },
    myDataBtn: { backgroundColor: '#1e293b', paddingVertical: 15, borderRadius: 12, alignItems: 'center', marginTop: 15, borderWidth: 1, borderColor: '#22d3ee' },
    myDataText: { color: '#22d3ee', fontWeight: 'bold', fontSize: 14 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
    modalContent: { width: width * 0.8, backgroundColor: '#1e293b', borderRadius: 12, padding: 15, elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.3, shadowRadius: 8 },
    modalItem: { paddingVertical: 12, borderBottomColor: '#334155', borderBottomWidth: 1 },
    modalText: { fontSize: 16, color: '#f1f5f9', textAlign: 'center' },
    modalClose: { paddingVertical: 12, alignItems: 'center' }
});