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
    ActivityIndicator
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { Checkbox } from 'expo-checkbox';

import { collection, addDoc } from "firebase/firestore";
import { db } from "../config/firebase";
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

export default function CreateAccountScreen() {

    const navigation = useNavigation<any>();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [age, setAge] = useState("");
    const [job, setJob] = useState("");
    const [telephone, setTelephone] = useState("");

    const [isSelected, setSelection] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleCreateAccount = async () => {

        if (!name || !email || !password || !age || !job) {
            alert("Please fill all fields");
            return;
        }

        if (!isSelected) {
            alert("Accept Privacy Policy");
            return;
        }

        setLoading(true);

        try {

            await addDoc(collection(db, "Login"), {
                name,
                email,
                password,
                age,
                job,
                telephone,
                createdAt: new Date()
            });

            alert("Account created successfully ✅");

            navigation.goBack();

        } catch (error) {
            console.log(error);
            alert("Error creating account");
        }

        setLoading(false);
    };

    return (
        <View style={styles.container}>

            {/* Background */}
            <View style={styles.backgroundContainer}>
                <View style={styles.circle1} />
                <View style={styles.circle2} />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.formContainer}
            >

                <View style={styles.card}>

                    <Text style={styles.classicTitle}>Create Account</Text>

                    {/* NAME */}
                    <View style={styles.inputContainer}>
                        <Ionicons name="person" size={18} color="#ADB5BD" style={styles.inputIcon} />
                        <TextInput
                            placeholder="Name"
                            style={styles.input}
                            placeholderTextColor="#ADB5BD"
                            value={name}
                            onChangeText={setName}
                        />
                    </View>

                    {/* EMAIL */}
                    <View style={styles.inputContainer}>
                        <Ionicons name="mail" size={18} color="#ADB5BD" style={styles.inputIcon} />
                        <TextInput
                            placeholder="Email"
                            style={styles.input}
                            placeholderTextColor="#ADB5BD"
                            value={email}
                            onChangeText={setEmail}
                        />
                    </View>

                    {/* PASSWORD */}
                    <View style={styles.inputContainer}>
                        <Ionicons name="lock-closed" size={18} color="#ADB5BD" style={styles.inputIcon} />
                        <TextInput
                            placeholder="Password"
                            style={styles.input}
                            secureTextEntry
                            placeholderTextColor="#ADB5BD"
                            value={password}
                            onChangeText={setPassword}
                        />
                    </View>

                    {/* AGE */}
                    <View style={styles.inputContainer}>
                        <Ionicons name="calendar" size={18} color="#ADB5BD" style={styles.inputIcon} />
                        <TextInput
                            placeholder="Age"
                            style={styles.input}
                            keyboardType="numeric"
                            placeholderTextColor="#ADB5BD"
                            value={age}
                            onChangeText={setAge}
                        />
                    </View>

                    {/* JOB */}
                    <View style={styles.inputContainer}>
                        <Ionicons name="briefcase" size={18} color="#ADB5BD" style={styles.inputIcon} />
                        <TextInput
                            placeholder="Job"
                            style={styles.input}
                            placeholderTextColor="#ADB5BD"
                            value={job}
                            onChangeText={setJob}
                        />
                    </View>
                    <View style={styles.inputContainer}>
                        <Ionicons name="briefcase" size={18} color="#ADB5BD" style={styles.inputIcon} />
                        <TextInput
                            placeholder="tel"
                            style={styles.input}
                            placeholderTextColor="#ADB5BD"
                            value={telephone}
                            onChangeText={setTelephone}
                        />
                    </View>

                    {/* CHECKBOX */}
                    <View style={styles.checkboxContainer}>
                        <Checkbox
                            value={isSelected}
                            onValueChange={setSelection}
                            color={isSelected ? '#5E72E4' : undefined}
                            style={styles.checkbox}
                        />
                        <Text style={styles.checkboxLabel}>
                            I agree with the <Text style={styles.policyLink}>Privacy Policy</Text>
                        </Text>
                    </View>

                    {/* BUTTON */}
                    <TouchableOpacity style={styles.createAccountBtn} onPress={handleCreateAccount}>

                        {loading
                            ? <ActivityIndicator color="#FFF" />
                            : <Text style={styles.btnText}>CREATE ACCOUNT</Text>
                        }

                    </TouchableOpacity>

                </View>
            </KeyboardAvoidingView>
        </View>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0f172a' }, // fond sombre
    backgroundContainer: { ...StyleSheet.absoluteFillObject, overflow: 'hidden' },

    circle1: {
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: 'rgba(255,255,255,0.06)',
        position: 'absolute',
        top: -50,
        left: -50,
    },
    circle2: {
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: 'rgba(255,255,255,0.06)',
        position: 'absolute',
        bottom: 50,
        right: -30,
    },

    formContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },

    card: {
        width: '100%',
        backgroundColor: '#1e293b', // carte sombre
        borderRadius: 16,
        padding: 20,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },

    classicTitle: {
        textAlign: 'center',
        color: '#f1f5f9', // texte clair
        marginBottom: 20,
        fontSize: 16,
        fontWeight: '600'
    },

    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#0f172a', // input sombre
        borderRadius: 12,
        marginBottom: 15,
        paddingHorizontal: 15,
        height: 50,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        borderWidth: 2,
        borderColor: '#22d3ee' // accent turquoise
    },

    inputIcon: { marginRight: 10, color: '#94a3b8' }, // icône gris clair
    input: { flex: 1, color: '#f1f5f9' }, // texte clair

    checkboxContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
    checkbox: { marginRight: 10, width: 20, height: 20, borderColor: '#22d3ee' },
    checkboxLabel: { color: '#f1f5f9', fontSize: 14 }, // texte clair
    policyLink: { color: '#22d3ee', fontWeight: '600' }, // lien accent turquoise

    createAccountBtn: {
        backgroundColor: '#22d3ee', // bouton turquoise
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: 'center',
        elevation: 3,
        marginTop: 10
    },

    btnText: { color: '#0f172a', fontWeight: 'bold', fontSize: 14 }, // texte sombre sur bouton clair
});