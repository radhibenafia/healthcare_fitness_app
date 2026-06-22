import React, { useEffect, useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Image,
    TouchableOpacity,
    ScrollView,
    Dimensions,
    StatusBar,
    Modal
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRoute, useNavigation } from '@react-navigation/native';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';

const { width, height } = Dimensions.get('window');

interface UserData {
    name: string;
    age: number;
    telephone: string;
    createdAt: string;
    job: string;
    email: string;
}

export default function ProfileScreen() {
    const route = useRoute();
    const navigation = useNavigation<any>();
    const { emailc, namec } = route.params as { emailc?: string, namec?: string };
    const email = emailc || 'unknown';

    const [user, setUser] = useState<UserData | null>(null);
    const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
    const [albumImages, setAlbumImages] = useState<string[]>([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    useEffect(() => {
        const fetchUser = async () => {
            if (!emailc) return;
            try {
                const q = query(collection(db, 'Login'), where('email', '==', emailc));
                const snapshot = await getDocs(q);
                if (!snapshot.empty) {
                    const docData = snapshot.docs[0].data();
                    setUser({
                        name: docData.name || '',
                        age: docData.age || 0,
                        telephone: docData.telephone || '',
                        createdAt: docData.createdAt?.toDate?.().toLocaleDateString() || '',
                        job: docData.job || '',
                        email: docData.email || '',
                    });
                }
            } catch (error) {
                console.log('Erreur récupération user:', error);
            }
        };

        const fetchAvatarAndAlbum = async () => {
            try {
                const q = query(collection(db, 'Image'), where('email', '==', email));
                const snapshot = await getDocs(q);
                if (!snapshot.empty) {
                    const images = snapshot.docs.map(doc => doc.data()).sort((a: any, b: any) => {
                        const dateA = a.createdAt?.toDate?.() || new Date(0);
                        const dateB = b.createdAt?.toDate?.() || new Date(0);
                        return dateB.getTime() - dateA.getTime();
                    });
                    if (images.length > 0) setAvatarUrl(images[0].url);
                    const urls = images.map((img: any) => img.url).filter((url: string) => !!url);
                    setAlbumImages(urls);
                }
            } catch (error) {
                console.log('Erreur récupération images:', error);
            }
        };

        fetchUser();
        fetchAvatarAndAlbum();
    }, [emailc]);

    const openImage = (url: string) => {
        setSelectedImage(url);
        setModalVisible(true);
    };

    const closeModal = () => {
        setModalVisible(false);
        setSelectedImage(null);
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <LinearGradient colors={["#f9fafb", "#f3f4f6", "#e5e7eb", "#d1d5db"]} style={styles.headerBackground} />

            <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                <View style={styles.profileCard}>
                    <View style={styles.avatarContainer}>
                        <Image
                            source={{ uri: avatarUrl || 'https://cdn-icons-png.flaticon.com/512/149/149071.png' }}
                            style={styles.avatar}
                        />
                    </View>

                    <View style={styles.buttonRow}>
                        <TouchableOpacity onPress={() => { navigation.navigate('addImage', { emailc, namec }) }} style={[styles.actionButton, styles.connectBtn]}>
                            <Text style={styles.actionButtonText}>ADD IMAGE</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => { navigation.navigate('contactScreen', { emailc, namec }) }} style={[styles.actionButton, styles.messageBtn]}>
                            <Text style={styles.actionButtonText}>MESSAGE</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>2k</Text>
                            <Text style={styles.statLabel}>Friends</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>{albumImages.length}</Text>
                            <Text style={styles.statLabel}>Photos</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>89</Text>
                            <Text style={styles.statLabel}>Comments</Text>
                        </View>
                    </View>

                    <View style={styles.infoSection}>
                        <Text style={styles.userName}>{user ? `${user.name}, ${user.age}` : 'Chargement...'}</Text>
                        <Text style={styles.userLocation}>{user ? user.job : ''}</Text>

                        <View style={styles.divider} />

                        <Text style={styles.bioText}>
                            {user ? `Telephone: ${user.telephone} | Créé le: ${user.createdAt}` : ''}
                        </Text>
                    </View>

                    <View style={styles.albumSection}>
                        <View style={styles.albumHeader}>
                            <Text style={styles.albumTitle}>Album</Text>
                            <TouchableOpacity>
                                <Text style={styles.viewAll}>View All</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.grid}>
                            {albumImages.length > 0 ? (
                                albumImages.map((url, index) => (
                                    <TouchableOpacity key={index} onPress={() => openImage(url)}>
                                        <Image source={{ uri: url }} style={styles.gridImage} />
                                    </TouchableOpacity>
                                ))
                            ) : (
                                <Text style={{ textAlign: 'center', width: '100%', color: '#8898AA' }}>Aucune image pour le moment</Text>
                            )}
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Modal pour image agrandie */}
            <Modal visible={modalVisible} transparent={true} animationType="fade">
                <View style={styles.modalOverlay}>
                    <Image source={{ uri: selectedImage || '' }} style={styles.modalImage} resizeMode="contain" />
                    <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
                        <Text style={styles.closeText}>✕</Text>
                    </TouchableOpacity>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#0f172a"
    },

    headerBackground: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 220
    },

    scrollView: {
        flex: 1
    },

    scrollContent: {
        paddingTop: 140,
        paddingBottom: 40
    },

    profileCard: {
        backgroundColor: "#111827",
        marginHorizontal: 20,
        borderRadius: 25,
        paddingHorizontal: 20,
        paddingBottom: 30,
        alignItems: "center",

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 10
    },

    avatarContainer: {
        marginTop: -70,
        borderRadius: 70,
        padding: 5,
        backgroundColor: "#111827",
        borderWidth: 3,
        borderColor: "#22d3ee"
    },

    avatar: {
        width: 130,
        height: 130,
        borderRadius: 65
    },

    buttonRow: {
        flexDirection: "row",
        marginTop: 25,
        gap: 15
    },

    actionButton: {
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 12,
        minWidth: 120,
        alignItems: "center"
    },

    connectBtn: {
        backgroundColor: "#22d3ee"
    },

    messageBtn: {
        backgroundColor: "#1f2937"
    },

    actionButtonText: {
        color: "white",
        fontWeight: "700",
        fontSize: 13
    },

    statsRow: {
        flexDirection: "row",
        width: "100%",
        justifyContent: "space-around",
        marginTop: 30
    },

    statItem: {
        alignItems: "center"
    },

    statNumber: {
        fontSize: 22,
        fontWeight: "800",
        color: "#f9fafb"
    },

    statLabel: {
        fontSize: 13,
        color: "#9ca3af",
        marginTop: 4
    },

    infoSection: {
        alignItems: "center",
        marginTop: 30,
        width: "100%"
    },

    userName: {
        fontSize: 26,
        fontWeight: "800",
        color: "#f9fafb"
    },

    userLocation: {
        fontSize: 16,
        color: "#9ca3af",
        marginTop: 6
    },

    divider: {
        width: "100%",
        height: 1,
        backgroundColor: "#1f2937",
        marginVertical: 25
    },

    bioText: {
        fontSize: 15,
        color: "#d1d5db",
        textAlign: "center",
        lineHeight: 22
    },

    albumSection: {
        width: "100%",
        marginTop: 30
    },

    albumHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 15
    },

    albumTitle: {
        fontSize: 18,
        fontWeight: "800",
        color: "#f9fafb"
    },

    viewAll: {
        color: "#22d3ee",
        fontSize: 14
    },

    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between"
    },

    gridImage: {
        width: (width - 100) / 3,
        height: (width - 100) / 3,
        borderRadius: 10,
        marginBottom: 10
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.95)",
        justifyContent: "center",
        alignItems: "center"
    },

    modalImage: {
        width: width * 0.9,
        height: height * 0.7,
        borderRadius: 10
    },

    closeButton: {
        position: "absolute",
        top: 50,
        right: 25,
        backgroundColor: "#22d3ee",
        borderRadius: 25,
        padding: 10
    },

    closeText: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#000"
    }

});