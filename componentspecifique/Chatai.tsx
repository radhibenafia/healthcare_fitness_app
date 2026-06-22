// GeminiChatbot.tsx
import React, { useState, useRef } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ActivityIndicator,
    StatusBar
} from 'react-native';

import { GoogleGenerativeAI } from '@google/generative-ai';

// Import service Speech-to-Text
import { startRecording, stopRecordingAndTranscribe } from '../services/speechToTextService';
import { Ionicons } from '@expo/vector-icons';

interface ChatEntry {
    type: 'user' | 'ai';
    text: string;
}

export default function GeminiChatbot() {

    const [question, setQuestion] = useState('');
    const [chatHistory, setChatHistory] = useState<ChatEntry[]>([
        { type: 'ai', text: 'Hello! How can I assist you today?' }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const [isRecording, setIsRecording] = useState(false);

    const scrollViewRef = useRef<ScrollView>(null);

    // ⚠️ Mettre clé API côté backend pour sécurité
    const apiKey = "AIzaSyALguOV55nhasJ2BMlPWLqFFCwR-jMfDag";
    const genAI = new GoogleGenerativeAI(apiKey);

    // Fonction pour envoyer le message texte au chatbot
    const handleGenerateText = async (inputText?: string) => {
        const userMessage = inputText ?? question;
        if (!userMessage.trim()) return;

        setChatHistory(prev => [...prev, { type: 'user', text: userMessage }]);
        setQuestion('');
        setIsLoading(true);

        try {
            const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
            const result = await model.generateContent(userMessage);
            const response = await result.response;
            const text = await response.text();
            const cleanedText = text.replace(/\*\s*/g, '');
            setChatHistory(prev => [...prev, { type: 'ai', text: cleanedText }]);
        } catch (error) {
            console.error(error);
            setChatHistory(prev => [...prev, { type: 'ai', text: "Désolé, une erreur est survenue." }]);
        } finally {
            setIsLoading(false);
        }
    };

    // Fonction pour gérer la voix
    const handleVoice = async () => {
        try {
            if (!isRecording) {
                setIsRecording(true);
                await startRecording();
            } else {
                setIsRecording(false);
                const text = await stopRecordingAndTranscribe();
                if (!text) return;
                setQuestion(text);
                handleGenerateText(text); // envoie direct la transcription
            }
        } catch (error) {
            console.log("Voice error", error);
            setIsRecording(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" backgroundColor="#1a1435" />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.flexContainer}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 25}
            >
                <View style={styles.backgroundContainer}>

                    {/* HEADER */}
                    <View style={styles.header}>
                        <View style={styles.headerTitleContainer}>
                            <View style={styles.robotIcon}><Text>🤖</Text></View>
                            <Text style={styles.headerTitle}>VitaSync AI bot</Text>
                        </View>
                        <TouchableOpacity style={styles.searchIcon}>
                            <Text style={{ color: '#fff', fontSize: 16 }}>🔍</Text>
                        </TouchableOpacity>
                    </View>

                    {/* SUB HEADER */}
                    <View style={styles.subHeaderCard}>
                        <View style={styles.subHeaderAvatar}><Text>🪐</Text></View>
                        <View>
                            <Text style={styles.subHeaderTitle}>AI Chatbot Assistant</Text>
                            <View style={styles.statusContainer}>
                                <View style={styles.statusDot} />
                                <Text style={styles.statusText}>Online</Text>
                            </View>
                        </View>
                        <View style={styles.headerActions}>
                            <Text style={styles.actionIcon}>↑</Text>
                            <Text style={styles.actionIcon}>-</Text>
                            <Text style={styles.actionIcon}>×</Text>
                        </View>
                    </View>

                    {/* CHAT AREA */}
                    <ScrollView
                        ref={scrollViewRef}
                        style={styles.chatContainer}
                        contentContainerStyle={{ paddingBottom: 20 }}
                        showsVerticalScrollIndicator={false}
                        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
                    >
                        {chatHistory.map((chat, index) => {
                            const isUser = chat.type === 'user';
                            return (
                                <View key={index} style={[styles.messageWrapper, isUser ? styles.messageWrapperUser : styles.messageWrapperAI]}>
                                    {!isUser && <View style={styles.avatarAI}><Text>🪐</Text></View>}
                                    <View style={[styles.chatBubble, isUser ? styles.userBubble : styles.aiBubble]}>
                                        <Text style={[styles.chatText, isUser ? styles.userText : styles.aiText]}>
                                            {chat.text}
                                        </Text>
                                    </View>
                                    {isUser && <View style={styles.avatarUser}><Text>👤</Text></View>}
                                </View>
                            );
                        })}

                        {isLoading && (
                            <View style={[styles.messageWrapper, styles.messageWrapperAI]}>
                                <View style={styles.avatarAI}><Text>🪐</Text></View>
                                <View style={[styles.chatBubble, styles.aiBubble, { width: 80, alignItems: 'center' }]}>
                                    <ActivityIndicator size="small" color="#4A4C8C" />
                                </View>
                            </View>
                        )}
                    </ScrollView>

                    {/* INPUT */}
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Type your message..."
                            placeholderTextColor="#999"
                            value={question}
                            onChangeText={setQuestion}
                            multiline={true}
                        />
                        <TouchableOpacity onPress={handleVoice}>
                            <Ionicons
                                name="mic-outline"      // icône micro
                                size={35}               // taille
                                color={isRecording ? 'red' : '#666'} // rouge si enregistrement
                            />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.generateButton, { opacity: question.trim() ? 1 : 0.5 }]}
                            onPress={() => handleGenerateText()}
                            disabled={!question.trim() || isLoading}
                        >
                            <Text style={styles.generateButtonText}>➤</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

// === STYLES ===
const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: "#111827" },
    flexContainer: { flex: 1 },
    backgroundContainer: { flex: 1, backgroundColor: "#111827", paddingHorizontal: 15 },
    header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 15 },
    headerTitleContainer: { flexDirection: "row", alignItems: "center" },
    robotIcon: { marginRight: 10 },
    headerTitle: { color: "#F9FAFB", fontSize: 20, fontWeight: "700" },
    searchIcon: { padding: 8, borderWidth: 1, borderColor: "#374151", borderRadius: 20 },
    subHeaderCard: { flexDirection: "row", alignItems: "center", backgroundColor: "#1F2937", borderRadius: 16, padding: 15, marginBottom: 12, borderWidth: 2, borderColor: "#22d3ee" },
    subHeaderAvatar: { width: 40, height: 40, backgroundColor: "#111827", borderRadius: 20, alignItems: "center", justifyContent: "center", marginRight: 12 },
    subHeaderTitle: { color: "#F9FAFB", fontSize: 16, fontWeight: "600" },
    statusContainer: { flexDirection: "row", alignItems: "center", marginTop: 4 },
    statusDot: { width: 8, height: 8, backgroundColor: "#22c55e", borderRadius: 4, marginRight: 6 },
    statusText: { color: "#9CA3AF", fontSize: 12 },
    headerActions: { flexDirection: "row", marginLeft: "auto", gap: 12 },
    actionIcon: { color: "#9CA3AF", fontSize: 18 },
    chatContainer: { flex: 1 },
    messageWrapper: { flexDirection: "row", marginBottom: 15, alignItems: "flex-end" },
    messageWrapperUser: { justifyContent: "flex-end" },
    messageWrapperAI: { justifyContent: "flex-start" },
    avatarUser: { width: 32, height: 32, backgroundColor: "#22d3ee", borderRadius: 16, alignItems: "center", justifyContent: "center", marginLeft: 8 },
    avatarAI: { width: 32, height: 32, backgroundColor: "#1F2937", borderRadius: 16, alignItems: "center", justifyContent: "center", marginRight: 8 },
    chatBubble: { maxWidth: "75%", paddingHorizontal: 14, paddingVertical: 10, borderRadius: 16 },
    userBubble: { backgroundColor: "#22d3ee", borderBottomRightRadius: 4 },
    aiBubble: { backgroundColor: "#1F2937", borderBottomLeftRadius: 4 },
    chatText: { fontSize: 15, lineHeight: 20 },
    userText: { color: "#0f172a", fontWeight: "500" },
    aiText: { color: "#F9FAFB" },
    inputContainer: { flexDirection: "row", alignItems: "center", backgroundColor: "#1F2937", borderRadius: 30, paddingHorizontal: 15, paddingVertical: 6, marginBottom: 45, marginTop: 8, borderWidth: 2, borderColor: "#22d3ee" },
    textInput: { flex: 1, minHeight: 40, maxHeight: 100, color: "#F9FAFB", fontSize: 16 },
    generateButton: { backgroundColor: "#22d3ee", width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
    generateButtonText: { color: "#0f172a", fontSize: 16, fontWeight: "bold" }
});