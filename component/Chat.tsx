import React, { useEffect, useState, useRef } from "react";
import {
    View,
    Text,
    TextInput,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import {
    collection,
    query,
    orderBy,
    onSnapshot,
    setDoc,
    doc,
    Timestamp,
} from "firebase/firestore";
import { db } from "../config/firebase";

type Message = {
    id: string;
    sender: string;
    receiver: string;
    text: string;
    timestamp: Timestamp;
};

export default function ChatScreen() {
    const route = useRoute<any>();
    const { email1, email2 } = route.params;

    const [inputMessage, setInputMessage] = useState("");
    const [messages, setMessages] = useState<Message[]>([]);
    const flatListRef = useRef<FlatList>(null);

    const receiverEmail = email2;

    useEffect(() => {
        const chatCollection = collection(db, "Messenger");
        const q = query(chatCollection, orderBy("timestamp", "asc"));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetchedMessages = snapshot.docs
                .map((doc) => {
                    const data = doc.data();
                    return {
                        id: doc.id,
                        sender: data.sender,
                        receiver: data.receiver,
                        text: data.text,
                        timestamp: data.timestamp,
                    } as Message;
                })
                .filter(
                    (msg) =>
                        (msg.sender === email1 && msg.receiver === receiverEmail) ||
                        (msg.sender === receiverEmail && msg.receiver === email1)
                );

            setMessages(fetchedMessages);

            setTimeout(() => {
                flatListRef.current?.scrollToEnd({ animated: true });
            }, 100);
        });

        return () => unsubscribe();
    }, [email1, receiverEmail]);

    const handleSendMessage = async () => {
        if (inputMessage.trim()) {
            const timestamp = Timestamp.now();

            const chatId = `${email1}_${receiverEmail}_${timestamp.toMillis()}`;

            const data = {
                text: inputMessage,
                timestamp: timestamp,
                sender: email1,
                receiver: receiverEmail,
            };

            try {
                await setDoc(doc(db, "Messenger", chatId), data);
                setInputMessage("");
            } catch (error) {
                console.log("Error sending message:", error);
            }
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
        >
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerText}>CHAT WITH {receiverEmail}</Text>
            </View>

            {/* Messages */}
            <FlatList
                ref={flatListRef}
                data={messages}
                keyExtractor={(item) => item.id}
                style={styles.messageContainer}
                contentContainerStyle={{ paddingBottom: 10 }}
                renderItem={({ item }) => {
                    const isMyMessage = item.sender === email1;

                    return (
                        <View
                            style={[
                                styles.messageWrapper,
                                {
                                    alignItems: isMyMessage ? "flex-end" : "flex-start",
                                },
                            ]}
                        >
                            <View
                                style={[
                                    styles.messageBubble,
                                    isMyMessage ? styles.myMessage : styles.otherMessage,
                                ]}
                            >
                                <Text
                                    style={isMyMessage ? styles.myMessageText : styles.otherMessageText}
                                >
                                    {item.text}
                                </Text>
                            </View>

                            <Text style={styles.timeText}>
                                {item.timestamp
                                    ?.toDate()
                                    .toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </Text>
                        </View>
                    );
                }}
            />

            {/* Input */}
            <View style={styles.inputContainer}>


                <TextInput
                    style={styles.textInput}
                    placeholder="Message"
                    value={inputMessage}
                    onChangeText={setInputMessage}
                />

                <TouchableOpacity onPress={handleSendMessage}>
                    <Ionicons name="send" size={24} color="#22d3ee" />
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#111827"
    },

    header: {
        paddingTop: 40,
        paddingBottom: 15,
        backgroundColor: "#1F2937",
        alignItems: "center",
        borderBottomWidth: 1,
        borderBottomColor: "#374151"
    },

    headerText: {
        fontSize: 18,
        fontWeight: "700",
        color: "#F9FAFB"
    },

    messageContainer: {
        flex: 1,
        paddingHorizontal: 12,
        paddingTop: 10
    },

    messageWrapper: {
        marginVertical: 6
    },

    messageBubble: {
        maxWidth: "75%",
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 16
    },

    myMessage: {
        backgroundColor: "#22d3ee",
        borderBottomRightRadius: 4
    },

    otherMessage: {
        backgroundColor: "#1F2937",
        borderBottomLeftRadius: 4,
        borderWidth: 2,
        borderColor: "#22d3ee"
    },

    myMessageText: {
        color: "#0f172a",
        fontSize: 15,
        fontWeight: "500"
    },

    otherMessageText: {
        color: "#F9FAFB",
        fontSize: 15
    },

    timeText: {
        fontSize: 11,
        color: "#9CA3AF",
        marginTop: 3
    },

    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        padding: 10,
        backgroundColor: "#1F2937",

        marginBottom: 60,
        borderWidth: 1,
        borderColor: "#22d3ee"
    },

    textInput: {
        flex: 1,
        backgroundColor: "#111827",
        borderRadius: 25,
        paddingHorizontal: 15,
        paddingVertical: 10,
        marginRight: 10,
        color: "#F9FAFB",
        borderWidth: 1,
        borderColor: "#22d3ee"
    }
});