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
import axios from 'axios';

interface ChatEntry {
    type: 'user' | 'ai';
    text: string;
}

export default function GroqChatbot() {
    const [question, setQuestion] = useState('');
    const [chatHistory, setChatHistory] = useState<ChatEntry[]>([
        { type: 'ai', text: 'Hello! I am your AI assistant powered by Groq.' }
    ]);
    const [isLoading, setIsLoading] = useState(false);

    const scrollViewRef = useRef<ScrollView>(null);

    // Fonction pour envoyer le message à ton API Express Groq
    const handleSendMessage = async () => {
        if (!question.trim()) return;

        const userMessage = question;
        setChatHistory(prev => [...prev, { type: 'user', text: userMessage }]);
        setQuestion('');
        setIsLoading(true);

        try {
            const response = await axios.post(
                'http://192.168.100.9:5000/groq/test',
                { message: userMessage }
            );

            // Ici on reçoit tout le texte complet
            const aiText = response.data;
            setChatHistory(prev => [...prev, { type: 'ai', text: aiText }]);
        } catch (error) {
            console.error('Error:', error);
            setChatHistory(prev => [...prev, { type: 'ai', text: 'Oops! Something went wrong.' }]);
        } finally {
            setIsLoading(false);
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
                        <Text style={styles.headerTitle}>Groq AI Chat</Text>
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
                                    {!isUser && <View style={styles.avatarAI}><Text>🤖</Text></View>}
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
                                <View style={styles.avatarAI}><Text>🤖</Text></View>
                                <View style={[styles.chatBubble, styles.aiBubble, { width: 80, alignItems: 'center' }]}>
                                    <ActivityIndicator size="small" color="#4A4C8C" />
                                </View>
                            </View>
                        )}
                    </ScrollView>

                    {/* INPUT AREA */}
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Type your message..."
                            placeholderTextColor="#999"
                            value={question}
                            onChangeText={setQuestion}
                            multiline
                        />
                        <TouchableOpacity
                            style={[styles.generateButton, { opacity: question.trim() ? 1 : 0.5 }]}
                            onPress={handleSendMessage}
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

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#111827' },
    flexContainer: { flex: 1 },
    backgroundContainer: { flex: 1, backgroundColor: '#111827', paddingHorizontal: 15 },
    header: { paddingVertical: 15 },
    headerTitle: { color: '#F9FAFB', fontSize: 22, fontWeight: '700' },
    chatContainer: { flex: 1 },
    messageWrapper: { flexDirection: 'row', marginBottom: 15, alignItems: 'flex-end' },
    messageWrapperUser: { justifyContent: 'flex-end' },
    messageWrapperAI: { justifyContent: 'flex-start' },
    avatarUser: { width: 32, height: 32, backgroundColor: '#22d3ee', borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
    avatarAI: { width: 32, height: 32, backgroundColor: '#1F2937', borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginRight: 8 },
    chatBubble: { maxWidth: '75%', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 16 },
    userBubble: { backgroundColor: '#22d3ee', borderBottomRightRadius: 4 },
    aiBubble: { backgroundColor: '#1F2937', borderBottomLeftRadius: 4 },
    chatText: { fontSize: 15, lineHeight: 20 },
    userText: { color: '#0f172a', fontWeight: '500' },
    aiText: { color: '#F9FAFB' },
    inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1F2937', borderRadius: 30, paddingHorizontal: 15, paddingVertical: 6, marginBottom: 45, marginTop: 8, borderWidth: 2, borderColor: '#22d3ee' },
    textInput: { flex: 1, minHeight: 40, maxHeight: 100, color: '#F9FAFB', fontSize: 16 },
    generateButton: { backgroundColor: '#22d3ee', width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginLeft: 10 },
    generateButtonText: { color: '#0f172a', fontSize: 16, fontWeight: 'bold' }
});