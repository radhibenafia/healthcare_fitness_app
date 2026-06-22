import { Audio } from "expo-av";
import * as FileSystemLegacy from "expo-file-system/legacy";
import axios from "axios";

const ASSEMBLY_AI_KEY = "839c469f93ea4c4f8d2a2d959b455918";

const recordingOptions: Audio.RecordingOptions = {
    android: {
        extension: ".m4a",
        outputFormat: 2,
        audioEncoder: 3,
        sampleRate: 44100,
        numberOfChannels: 2,
        bitRate: 128000,
    },
    ios: {
        extension: ".caf",
        audioQuality: 0,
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

let recording: Audio.Recording | null = null;

export const startRecording = async () => {

    const { status } = await Audio.requestPermissionsAsync();

    if (status !== "granted") {
        throw new Error("Microphone permission required");
    }

    await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
    });

    recording = new Audio.Recording();

    await recording.prepareToRecordAsync(recordingOptions);

    await recording.startAsync();
};

export const stopRecordingAndTranscribe = async () => {

    if (!recording) throw new Error("No recording");

    await recording.stopAndUnloadAsync();

    const uri = recording.getURI();

    if (!uri) throw new Error("Audio not found");

    const base64 = await FileSystemLegacy.readAsStringAsync(uri, {
        encoding: "base64",
    });

    const arrayBuffer = Uint8Array.from(atob(base64), c => c.charCodeAt(0));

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

    while (true) {

        const polling = await axios.get(
            `https://api.assemblyai.com/v2/transcript/${transcriptId}`,
            { headers: { authorization: ASSEMBLY_AI_KEY } }
        );

        const data = polling.data;

        if (data.status === "completed") {
            recording = null;
            return data.text;
        }

        if (data.status === "error") {
            throw new Error(data.error);
        }

        await new Promise(r => setTimeout(r, 3000));
    }
};