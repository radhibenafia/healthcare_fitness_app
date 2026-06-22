import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    ScrollView,
    Image,
    TouchableOpacity,
    Animated,
    Dimensions
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

export default function Home() {
    const navigation = useNavigation<any>();
    const route = useRoute();
    const params = route.params as { name?: string; email?: string } | undefined;

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const sidebarAnim = useState(new Animated.Value(-width * 0.6))[0];

    // Ouvrir / fermer sidebar
    const toggleSidebar = () => {
        if (sidebarOpen) {
            Animated.timing(sidebarAnim, {
                toValue: -width * 0.6,
                duration: 250,
                useNativeDriver: false,
            }).start(() => setSidebarOpen(false));
        } else {
            setSidebarOpen(true);
            Animated.timing(sidebarAnim, {
                toValue: 0,
                duration: 250,
                useNativeDriver: false,
            }).start();
        }
    };

    // Déconnexion
    const handleLogout = async () => {
        await AsyncStorage.removeItem('user');
        navigation.replace('loginScreen');
    };

    return (
        <View style={styles.container}>
            {/* Header avec menu et bouton Déconnexion */}
            <View style={styles.header}>
                <TouchableOpacity onPress={toggleSidebar}>
                    <MaterialIcons name="menu" size={28} color="#FFF" />
                </TouchableOpacity>

                {params?.name && <Text style={styles.welcomeText}>Vita sync Get started {params.name} !</Text>}


            </View>

            {/* Barre de Recherche */}
            <View style={styles.searchSection}>
                <Ionicons name="search" size={20} color="#ADB5BD" style={styles.searchIcon} />
                <TextInput
                    style={styles.input}
                    placeholder="What are you looking for?"
                    placeholderTextColor="#ADB5BD"
                />
            </View>

            {/* Filtres de Catégories */}
            <View style={styles.categoryContainer}>

            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Article 1: Large Card */}
                <View style={styles.card}>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1574482620826-40685ca5ebd2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0' }}
                        style={styles.cardImageLarge}
                    />
                    <View style={styles.cardContent}>
                        <Text style={styles.cardTitle} numberOfLines={2}>Ice cream is made with carrageenan ...</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('AppelApi', { number: 1, email: params?.email, name: params?.name })}>
                            <Text style={styles.viewArticle}>View article</Text>
                        </TouchableOpacity>
                    </View>
                </View>


                {/* Articles 2 & 3: Double Row */}
                {/* Articles 2 & 3: ScrollView horizontal */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20, gap: 12 }}
                >
                    <View style={styles.halfCardHorizontal}>
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1494597564530-871f2b93ac55?q=80&w=1113&auto=format&fit=crop&ixlib=rb-4.1.0' }}
                            style={styles.cardImageHalfHorizontal}
                        />
                        <Text style={styles.cardTitleSmall} numberOfLines={2}>
                            Is makeup one of your daily esse ...
                        </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('AppelApi', { number: 2, email: params?.email, name: params?.name })}>
                            <Text style={styles.viewArticleSmall}>View article</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.halfCardHorizontal}>
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1444312645910-ffa973656eba?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0' }}
                            style={styles.cardImageHalfHorizontal}
                        />
                        <Text style={styles.cardTitleSmall} numberOfLines={2}>
                            Coffee is more than just a drink: It's ...
                        </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('AppelApi', { number: 3, email: params?.email, name: params?.name })}>
                            <Text style={styles.viewArticleSmall}>View article</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.halfCardHorizontal}>
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1694097296764-d3219567d96b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0' }}
                            style={styles.cardImageHalfHorizontal}
                        />
                        <Text style={styles.cardTitleSmall} numberOfLines={2}>
                            Coffee is more than just a drink: It's ...
                        </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('AppelApi', { number: 3, email: params?.email, name: params?.name })}>
                            <Text style={styles.viewArticleSmall}>View article</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.halfCardHorizontal}>
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1444312645910-ffa973656eba?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0' }}
                            style={styles.cardImageHalfHorizontal}
                        />
                        <Text style={styles.cardTitleSmall} numberOfLines={2}>
                            Coffee is more than just a drink: It's ...
                        </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('AppelApi', { number: 3, email: params?.email, name: params?.name })}>
                            <Text style={styles.viewArticleSmall}>View article</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>


                {/* Article 4: Horizontal Card */}
                <View style={styles.cardHorizontal}>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0' }}
                        style={styles.cardImageHorizontal}
                    />
                    <View style={styles.cardContentHorizontal}>
                        <Text style={styles.cardTitle} numberOfLines={2}>Fashion is a popular style, especially in ldlmdmldldl,,dl,ldljdjdljlkdjldjldjlkjdl
                            kdldkldjjdlj
                            ldldldddddddddddddddddddkdmsmsms
                            sklkslsl...</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('AppelApi', { number: 4, email: params?.email, name: params?.name })}>
                            <Text style={styles.viewArticleSmall}>View article</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.cardHorizontal}>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1752247704640-6fe8e51cfc01?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0' }}
                        style={styles.cardImageHorizontal}
                    />
                    <View style={styles.cardContentHorizontal}>
                        <Text style={styles.cardTitle} numberOfLines={2}>Fashion is a popular style, especially in ldlmdmldldl,,dl,ldljdjdljlkdjldjldjlkjdl
                            kdldkldjjdlj
                            ldldldddddddddddddddddddkdmsmsms
                            sklkslsl...</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('AppelApi', { number: 4, email: params?.email, name: params?.name })}>
                            <Text style={styles.viewArticleSmall}>View article</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.cardHorizontal}>
                    <Image
                        source={{ uri: 'https://plus.unsplash.com/premium_photo-1733306621909-1d63c088a93e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0' }}
                        style={styles.cardImageHorizontal}
                    />
                    <View style={styles.cardContentHorizontal}>
                        <Text style={styles.cardTitle} numberOfLines={2}>Fashion is a popular style, especially in ldlmdmldldl,,dl,ldljdjdljlkdjldjldjlkjdl
                            kdldkldjjdlj
                            ldldldddddddddddddddddddkdmsmsms
                            sklkslsl...</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('AppelApi', { number: 4, email: params?.email, name: params?.name })}>
                            <Text style={styles.viewArticleSmall}>View article</Text>
                        </TouchableOpacity>
                    </View>

                </View>
                <View style={styles.cardHorizontal}>
                    <Image
                        source={{ uri: 'https://plus.unsplash.com/premium_photo-1733306621909-1d63c088a93e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0' }}
                        style={styles.cardImageHorizontal}
                    />
                    <View style={styles.cardContentHorizontal}>
                        <Text style={styles.cardTitle} numberOfLines={2}>Fashion is a popular style, especially in ldlmdmldldl,,dl,ldljdjdljlkdjldjldjlkjdl
                            kdldkldjjdlj
                            ldldldddddddddddddddddddkdmsmsms
                            sklkslsl...</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('AppelApi', { number: 4, email: params?.email, name: params?.name })}>
                            <Text style={styles.viewArticleSmall}>View article</Text>
                        </TouchableOpacity>
                    </View>

                </View>

            </ScrollView>


            {/* Overlay */}
            {sidebarOpen && (
                <TouchableOpacity style={styles.overlay} onPress={toggleSidebar} activeOpacity={1} />
            )}

            {/* Sidebar */}
            <Animated.View style={[styles.sidebar, { left: sidebarAnim }]}>
                <ScrollView contentContainerStyle={{ paddingTop: 20 }}>
                    <Text style={styles.sidebarTitle}>Menu</Text>

                    {/* Profil */}
                    <TouchableOpacity
                        style={styles.sidebarItem}
                        onPress={() => {
                            toggleSidebar();
                            navigation.navigate('Profil', { namec: params?.name, emailc: params?.email }); // écran Profil
                        }}
                    >
                        <Ionicons name="person-circle-outline" size={22} color="#5E72E4" />
                        <Text style={styles.sidebarText}>Profil</Text>
                    </TouchableOpacity>

                    {/* All Account */}
                    <TouchableOpacity
                        style={styles.sidebarItem}
                        onPress={() => {
                            toggleSidebar();
                            navigation.navigate('allAccount', { email: params?.email, name: params?.name });
                        }}
                    >
                        <Ionicons name="people-outline" size={22} color="#5E72E4" />
                        <Text style={styles.sidebarText}>ALL ACCOUNTS</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.sidebarItem}
                        onPress={() => {
                            toggleSidebar();
                            navigation.navigate('searchApi');
                        }}
                    >
                        <Ionicons name="search-outline" size={22} color="#5E72E4" />
                        <Text style={styles.sidebarText}>Search API</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.sidebarItem}
                        onPress={() => {
                            toggleSidebar();
                            navigation.navigate('WeatherApp');
                        }}
                    >
                        <Ionicons name="sunny-outline" size={22} color="#5E72E4" />
                        <Text style={styles.sidebarText}>Weather</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.sidebarItem}
                        onPress={() => {
                            toggleSidebar();
                            navigation.navigate('PasCount', { email: params?.email, name: params?.name });
                        }}
                    >
                        <Ionicons name="walk-outline" size={22} color="#5E72E4" />
                        <Text style={styles.sidebarText}>WALKING</Text>
                    </TouchableOpacity>


                    <TouchableOpacity
                        style={styles.sidebarItem}
                        onPress={() => {
                            toggleSidebar();
                            navigation.navigate('FitnessScreen', { email: params?.email, name: params?.name });
                        }}
                    >
                        <Ionicons name="fitness-outline" size={22} color="#5E72E4" />
                        <Text style={styles.sidebarText}>Fitness</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.sidebarItem}
                        onPress={() => {
                            toggleSidebar();
                            navigation.navigate('Form', { email: params?.email, name: params?.name });
                        }}
                    >
                        <Ionicons name="create-outline" size={22} color="#5E72E4" />
                        <Text style={styles.sidebarText}>Form</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.sidebarItem}
                        onPress={() => {
                            toggleSidebar();
                            navigation.navigate('ActivityTracker', { email: params?.email, name: params?.name });
                        }}
                    >
                        <Ionicons name="walk-outline" size={22} color="#5E72E4" />
                        <Text style={styles.sidebarText}>Activity Tracker</Text>
                    </TouchableOpacity>


                    <TouchableOpacity
                        style={styles.sidebarItem}
                        onPress={() => {
                            toggleSidebar();
                            navigation.navigate('MeetCoach', { email: params?.email, name: params?.name });
                        }}
                    >
                        <Ionicons name="person-outline" size={22} color="#5E72E4" />
                        <Text style={styles.sidebarText}>Meet Coach</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.sidebarItem}
                        onPress={() => {
                            toggleSidebar();
                            navigation.navigate('FoodTrackerSecond');
                        }}
                    >
                        <Ionicons name="chatbubble-ellipses-outline" size={22} color="#5E72E4" />
                        <Text style={styles.sidebarText}>GroQ AI</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.sidebarItem}
                        onPress={() => {
                            toggleSidebar();
                            navigation.navigate('Privacy', { email: params?.email, name: params?.name });
                        }}
                    >
                        <Ionicons name="help-circle-outline" size={22} color="#5E72E4" />
                        <Text style={styles.sidebarText}>About App</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.sidebarItem}
                        onPress={() => {
                            toggleSidebar();
                            navigation.navigate('PrivacySecond', { email: params?.email, name: params?.name });
                        }}
                    >
                        <Ionicons name="shield-checkmark-outline" size={22} color="#5E72E4" />
                        <Text style={styles.sidebarText}>Privacy App</Text>
                    </TouchableOpacity>
                    {/*
                    <TouchableOpacity
                        style={styles.sidebarItem}
                        onPress={() => {
                            toggleSidebar();
                            navigation.navigate('Test');
                        }}
                    >
                        <Ionicons name="shield-checkmark-outline" size={22} color="#5E72E4" />
                        <Text style={styles.sidebarText}>screen test code</Text>
                    </TouchableOpacity>*/}



                    {/* Déconnexion */}
                    <TouchableOpacity style={styles.sidebarItem} onPress={handleLogout}>
                        <Ionicons name="log-out-outline" size={22} color="#2DCE89" />
                        <Text style={styles.sidebarText}>Déconnexion</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.sidebarItem} >

                    </TouchableOpacity>

                </ScrollView>
            </Animated.View>
        </View>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#111827' }, // fond sombre moderne
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 20,
        paddingBottom: 10,
        height: 60,
        backgroundColor: '#1f2937', // sombre et élégant
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    welcomeText: { fontSize: 16, color: '#f9fafb', fontWeight: '600', flex: 1, textAlign: 'center' },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#22d3ee',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 16,
    },
    logoutText: { color: '#111827', fontWeight: 'bold', marginLeft: 5 },
    searchSection: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1f2937',
        marginHorizontal: 16,
        marginTop: 15,
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 45,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    searchIcon: { marginRight: 10 },
    input: { flex: 1, color: '#f9fafb' },
    categoryContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginVertical: 15,
    },
    categoryButton: { flexDirection: 'row', alignItems: 'center' },
    categoryText: { marginLeft: 8, color: '#f9fafb', fontWeight: '600' },
    verticalDivider: { width: 1, height: 20, backgroundColor: '#374151' },
    scrollContent: { paddingHorizontal: 16, paddingBottom: 20 },
    card: { backgroundColor: '#1f2937', borderRadius: 12, marginBottom: 16, overflow: 'hidden', elevation: 5 },
    cardImageLarge: { width: '100%', height: 180, borderTopLeftRadius: 12, borderTopRightRadius: 12 },
    cardContent: { padding: 12 },
    cardTitle: { fontSize: 14, color: '#f9fafb', fontWeight: '500', marginBottom: 8 },
    viewArticle: { color: '#22d3ee', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' },
    row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
    halfCard: { backgroundColor: '#1f2937', borderRadius: 12, width: '48%', paddingBottom: 12, elevation: 5 },
    cardImageHalf: { width: '100%', height: 120, borderTopLeftRadius: 12, borderTopRightRadius: 12 },
    cardTitleSmall: { fontSize: 13, color: '#f9fafb', paddingHorizontal: 8, marginTop: 8 },
    viewArticleSmall: { color: '#22d3ee', fontSize: 11, paddingHorizontal: 8, marginTop: 5, fontWeight: 'bold' },
    cardHorizontal: {
        flexDirection: 'row',
        backgroundColor: '#1f2937',
        borderRadius: 12,
        height: 120,
        elevation: 10,
        overflow: 'hidden',
        marginBottom: 10, // <-- petit espace sous chaque carte
    },
    cardImageHorizontal: { width: '40%', height: '100%', borderTopLeftRadius: 12, borderBottomLeftRadius: 12 },
    cardContentHorizontal: { width: '60%', padding: 12, justifyContent: 'center' },

    // Sidebar
    sidebar: {
        position: 'absolute',
        top: 65,
        bottom: 0,
        width: width * 0.6,
        backgroundColor: '#111827',
        elevation: 12,
        paddingTop: 60,
        paddingHorizontal: 16,
        zIndex: 10,
        shadowColor: '#000',
        shadowOffset: { width: 2, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 6,
        borderWidth: 2,
        borderColor: '#22d3ee',

    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.4)',
        zIndex: 5,
    },
    sidebarTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, color: '#f9fafb' },
    sidebarItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
    sidebarText: { marginLeft: 10, fontSize: 16, color: '#f9fafb' },
    sidebarItemprivacy: { flexDirection: 'row', alignItems: 'center', marginTop: 190, marginBottom: 50 },
    sidebarTextprivacy: { marginLeft: 10, fontSize: 16, color: '#f9fafb' },
    sidebarItemlogout: { flexDirection: 'row', alignItems: 'center', marginTop: 100, marginBottom: 80 },
    sidebarTextlogout: { marginLeft: 10, fontSize: 16, color: '#22d3ee' },
    halfCardHorizontal: {
        backgroundColor: '#1f2937',
        borderRadius: 12,
        width: 200, // largeur fixe pour horizontal scroll
        paddingBottom: 12,
        elevation: 5,
        marginRight: 12,
    },
    cardImageHalfHorizontal: {
        width: '100%',
        height: 120,
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
    },
});