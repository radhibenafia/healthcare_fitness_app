import React, { useEffect } from "react";
import { SafeAreaView, Text } from "react-native";
import { WebView } from "react-native-webview";
import { Camera } from "expo-camera";
import { Audio } from "expo-av";
import { useRoute } from "@react-navigation/native";

export default function LiveMeeting() {
    const route = useRoute();
    const { liveUrl, nomLive } = route.params as {
        liveUrl?: string;
        nomLive?: string;
    };

    const liveUrlc = liveUrl || "unknown";
    const nomLivec = nomLive || "error";



    useEffect(() => {
        const getPermissions = async () => {

            await Camera.requestCameraPermissionsAsync();

            await Audio.requestPermissionsAsync();

            await Audio.setAudioModeAsync({
                allowsRecordingIOS: true,
                playsInSilentModeIOS: true,
            });

        };

        getPermissions();
    }, []);

    const url = `${liveUrlc}/${nomLivec}`;

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <Text style={{ fontSize: 20, fontWeight: "bold", textAlign: "center", marginVertical: 10 }}>{nomLivec} </Text>
            <WebView
                source={{ uri: url }}
                style={{ flex: 1 }}
                javaScriptEnabled
                domStorageEnabled
                allowsInlineMediaPlayback
                mediaPlaybackRequiresUserAction={false}
                startInLoadingState
            />

        </SafeAreaView>
    );
}