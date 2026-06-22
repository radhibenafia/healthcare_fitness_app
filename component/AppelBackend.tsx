import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    ActivityIndicator,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
    StatusBar
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
// Assure-toi d'avoir expo-icons ou remplace par du texte

export default function AppelBackend() {
    const navigation = useNavigation();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchData = () => {
        setLoading(true);
        setError(null);
        fetch('http://10.0.2.2:5000/pg/onepopulation')
            .then((res) => res.json())
            .then((json) => setData(json))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    };

    useEffect(() => { fetchData(); }, []);

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" />

            {/* Header Bleu Turquoise comme dans l'image */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backArrow}>‹</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Données de Population</Text>
                <Text style={styles.headerSubtitle}>Statistiques actuelles</Text>
            </View>

            <View style={styles.contentCard}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    {loading ? (
                        <ActivityIndicator size="large" color="#71D7E6" style={{ marginTop: 50 }} />
                    ) : error ? (
                        <View style={styles.errorContainer}>
                            <Text style={styles.errorText}>⚠ {error}</Text>
                            <TouchableOpacity style={styles.searchButton} onPress={fetchData}>
                                <Text style={styles.buttonText}>Réessayer</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <View style={styles.dataContainer}>
                            <Text style={styles.dataLabel}>Résultat JSON :</Text>
                            <View style={styles.jsonBox}>
                                <Text style={styles.jsonText}>{JSON.stringify(data, null, 2)}</Text>
                            </View>
                        </View>
                    )}
                </ScrollView>

                {/* Bouton style "Order Now" / "Search" */}
                <TouchableOpacity style={styles.actionButton} onPress={() => { }}>
                    <Text style={styles.buttonText}>Actualiser les données</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#71D7E6', // Bleu turquoise de l'image
    },
    header: {
        paddingHorizontal: 25,
        paddingTop: 20,
        paddingBottom: 40,
    },
    backButton: {
        marginBottom: 10,
    },
    backArrow: {
        fontSize: 40,
        color: '#FFF',
        fontWeight: '300',
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFF',
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#E0F7FA',
        marginTop: 5,
    },
    contentCard: {
        flex: 1,
        backgroundColor: '#FFF',
        borderTopLeftRadius: 35,
        borderTopRightRadius: 35,
        paddingHorizontal: 25,
        paddingTop: 30,
        paddingBottom: 20,
    },
    dataContainer: {
        marginBottom: 20,
    },
    dataLabel: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 15,
    },
    jsonBox: {
        backgroundColor: '#F5F7F9',
        borderRadius: 15,
        padding: 15,
        borderWidth: 1,
        borderColor: '#EEE',
    },
    jsonText: {
        fontFamily: 'monospace',
        fontSize: 13,
        color: '#555',
    },
    actionButton: {
        backgroundColor: '#5A6B7D', // Gris-bleu du bouton "Search"
        height: 55,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
    },
    buttonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    errorContainer: {
        alignItems: 'center',
        marginTop: 40,
    },
    errorText: {
        color: '#D32F2F',
        marginBottom: 20,
        textAlign: 'center',
    },
    searchButton: {
        backgroundColor: '#71D7E6',
        paddingHorizontal: 30,
        paddingVertical: 12,
        borderRadius: 25,
    }
});