import React, { useState, useRef } from 'react';
import {
    Animated,
    View,
    Text,
    StyleSheet,
    TextInput,
    Image,
    TouchableOpacity,
    SafeAreaView,
    ActivityIndicator,
    Alert,
    Linking,
    Dimensions,
    Modal
} from 'react-native';
import axios from 'axios';

interface ResultItem {
    title: string;
    imageUrl?: string;
    link: string;
    duration?: string;
    source?: string;
    type: "image" | "video";
}

const API_KEY = "d4fa0178c1b70774d6e3248cfa8b67a4b71bfdb1";
const { width } = Dimensions.get("window");

export default function HomeScreen() {

    const [query, setQuery] = useState('');
    const [results, setResults] = useState<ResultItem[]>([]);
    const [loading, setLoading] = useState(false);

    const [videoModalVisible, setVideoModalVisible] = useState(false);
    const [videoQuery, setVideoQuery] = useState('');

    const scrollY = useRef(new Animated.Value(0)).current;

    const footerOpacity = scrollY.interpolate({
        inputRange: [0, 50],
        outputRange: [1, 0],
        extrapolate: 'clamp',
    });

    /* ================= IMAGE SEARCH ================= */
    const searchImages = async () => {
        if (!query.trim()) return;
        setLoading(true);

        try {
            const response = await axios.post(
                "https://google.serper.dev/images",
                { q: query },
                {
                    headers: {
                        "X-API-KEY": API_KEY,
                        "Content-Type": "application/json"
                    }
                }
            );

            const images = response.data?.images?.map((item: any) => ({
                title: item.title,
                imageUrl: item.imageUrl,
                link: item.link,
                type: "image"
            }));

            setResults(images || []);
        } catch (error) {
            Alert.alert("Erreur", "Impossible de récupérer les images.");
        } finally {
            setLoading(false);
        }
    };

    /* ================= VIDEO SEARCH ================= */
    const searchVideos = async () => {
        if (!videoQuery.trim()) return;

        setLoading(true);
        setVideoModalVisible(false);

        try {
            const response = await axios.post(
                "https://google.serper.dev/videos",
                { q: videoQuery },
                {
                    headers: {
                        "X-API-KEY": API_KEY,
                        "Content-Type": "application/json"
                    }
                }
            );

            const videos = response.data?.videos?.map((item: any) => ({
                title: item.title,
                imageUrl: item.imageUrl,
                link: item.link,
                duration: item.duration,
                source: item.source,
                type: "video"
            }));

            setResults(videos || []);
        } catch (error) {
            Alert.alert("Erreur", "Impossible de récupérer les vidéos.");
        } finally {
            setLoading(false);
        }
    };

    /* ================= RENDER CARD ================= */
    const renderItem = ({ item }: { item: ResultItem }) => (
        <View style={styles.card}>
            {item.imageUrl && (
                <Image
                    source={{ uri: item.imageUrl }}
                    style={styles.image}
                    resizeMode="cover"
                />
            )}

            <View style={styles.cardContent}>
                <Text numberOfLines={2} style={styles.title}>
                    {item.title}
                </Text>

                {item.type === "video" && (
                    <Text style={styles.videoInfo}>
                        {item.source} • {item.duration}
                    </Text>
                )}

                <Text
                    style={styles.link}
                    onPress={() => Linking.openURL(item.link)}
                >
                    Open Link
                </Text>
            </View>
        </View>
    );

    const FooterButton = ({ title, onPress }: { title: string; onPress: () => void }) => (
        <TouchableOpacity style={styles.footerButton} onPress={onPress}>
            <Text style={styles.footerButtonText}>{title}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>

            <View style={styles.header}>
                <Text style={styles.headerTitle}>Search App</Text>
            </View>

            {/* SEARCH BAR IMAGE */}
            <View style={styles.searchContainer}>
                <TextInput
                    placeholder="Search images..."
                    value={query}
                    onChangeText={setQuery}
                    style={styles.input}
                    onSubmitEditing={searchImages}
                />
                <TouchableOpacity onPress={searchImages} style={styles.searchButton}>
                    <Text style={{ color: "#fff", fontWeight: '600' }}>Search</Text>
                </TouchableOpacity>
            </View>

            {loading && <ActivityIndicator size="large" color="#5E72E4" style={{ marginTop: 20 }} />}

            <Animated.FlatList
                data={results}
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderItem}
                contentContainerStyle={{ paddingBottom: 120 }}
                showsVerticalScrollIndicator={false}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: true }
                )}
            />

            {/* VIDEO SEARCH MODAL */}
            <Modal visible={videoModalVisible} transparent animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>


                        <TextInput
                            placeholder="Enter video keyword..."
                            value={videoQuery}
                            onChangeText={setVideoQuery}
                            style={[styles.input, { marginBottom: 15 }]}
                        />

                        <TouchableOpacity
                            style={styles.searchButton}
                            onPress={searchVideos}
                        >
                            <Text style={{ color: "#fff" }}>Search Videos</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => setVideoModalVisible(false)}
                            style={{ marginTop: 10 }}
                        >
                            <Text style={{ color: "red" }}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* FOOTER */}
            <Animated.View style={[styles.footer, { opacity: footerOpacity }]}>
                <FooterButton title="Images" onPress={searchImages} />
                <FooterButton title="News" onPress={() => Alert.alert("News coming soon")} />
                <FooterButton title="Videos" onPress={() => setVideoModalVisible(true)} />
            </Animated.View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#111827",
        paddingHorizontal: 16
    },

    header: {
        paddingVertical: 20
    },

    headerTitle: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#E5E7EB",
        letterSpacing: 1
    },

    searchContainer: {
        flexDirection: "row",
        marginBottom: 15
    },

    input: {
        flex: 1,
        backgroundColor: "#1f2a44",
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        color: "#E5E7EB",

        borderWidth: 2,          // largeur du contour
        borderColor: "#22d3ee",
    },

    searchButton: {
        marginLeft: 10,
        backgroundColor: "#22d3ee",
        paddingHorizontal: 18,
        justifyContent: "center",
        borderRadius: 12,
        paddingVertical: 12
    },

    card: {
        backgroundColor: "#1f2a44",
        borderRadius: 22,
        marginVertical: 12,
        overflow: "hidden",

        borderLeftWidth: 6,
        borderLeftColor: "#22d3ee",

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 8,
        elevation: 6
    },

    image: {
        width: "100%",
        height: 190
    },

    cardContent: {
        padding: 15
    },

    title: {
        fontSize: 15,
        fontWeight: "bold",
        color: "#F9FAFB"
    },

    link: {
        color: "#22d3ee",
        marginTop: 8,
        textDecorationLine: "underline"
    },

    videoInfo: {
        marginTop: 6,
        color: "#9CA3AF",
        fontSize: 12
    },

    footer: {
        position: "absolute",
        bottom: 30,
        left: 16,
        width: width - 32,
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "#1f2a44",
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderRadius: 18,

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.35,
        shadowRadius: 8,
        elevation: 8
    },

    footerButton: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center"
    },

    footerButtonText: {
        color: "#22d3ee",
        fontWeight: "bold",
        fontSize: 14
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.8)",
        justifyContent: "center",
        alignItems: "center"
    },

    modalContent: {
        width: "92%",
        backgroundColor: "#1f2a44",
        padding: 30,
        borderRadius: 22,

        shadowColor: "#000",
        shadowOpacity: 0.4,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 }
    }

});