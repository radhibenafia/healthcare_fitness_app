import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    ImageBackground,
    SafeAreaView,
    ActivityIndicator,
    StatusBar,
    Dimensions, TextInput, TouchableOpacity
} from 'react-native';
import Weatheralert from '../componentspecifique/WeatherAlert';

const { width } = Dimensions.get('window');

// --- Configuration ---
const API_KEY = '793b11ebf719461898f105954240507';
const CITY = 'Paris'; // Vous pouvez changer dynamiquement

export default function WeatherApp() {
    const [loading, setLoading] = useState(true);
    const [weather, setWeather] = useState<any>(null);
    const [city, setCity] = useState(CITY);

    useEffect(() => {
        fetchWeather();
    }, []);

    const fetchWeather = async () => {
        try {
            const response = await fetch(
                `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes&lang=fr`
            );
            const data = await response.json();
            setWeather(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };
    const getWeatherImage = () => {
        const temp = weather?.current?.temp_c;

        if (temp === undefined) return require('../assets/cloud.jpg');

        if (temp <= 10)
            return require('../assets/rain.jpg');

        if (temp <= 24)
            return require('../assets/cloud.jpg');

        return require('../assets/sunny.jpg');
    };

    if (loading) {
        return (
            <View style={styles.loader}>
                <ActivityIndicator size="large" color="#5E72E4" />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Header Argon */}
            <View style={styles.navbar}>
                <Text style={styles.navTitle}>choose your countrey</Text>
            </View>
            <View style={{ padding: 15, flexDirection: "row" }}>

                <TextInput
                    placeholder="Enter city..."
                    value={city}
                    onChangeText={setCity}
                    style={{
                        flex: 1,
                        backgroundColor: "white",
                        borderRadius: 8,
                        paddingHorizontal: 15,
                        height: 45,
                        marginRight: 10,
                        elevation: 2,
                        borderWidth: 2,
                        borderColor: "#22d3ee"
                    }}
                />

                <TouchableOpacity
                    onPress={fetchWeather}
                    style={{
                        backgroundColor: "#06b6d4",
                        paddingHorizontal: 20,
                        borderRadius: 8,
                        justifyContent: "center",
                        alignItems: "center"
                    }}
                >
                    <Text style={{ color: "white", fontWeight: "bold" }}>
                        Search
                    </Text>
                </TouchableOpacity>

            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.sectionHeader}>Météo</Text>
                <Text style={styles.locationSubText}>📍 {weather?.location.name}</Text>

                {/* Carte Principale */}
                <ImageBackground
                    source={getWeatherImage()}
                    style={styles.mainCard}
                    imageStyle={{ borderRadius: 12 }}
                >
                    <View style={styles.overlay}>
                        <Text style={styles.mainTemp}>{Math.round(weather?.current.temp_c)}°</Text>
                        <Text style={styles.conditionText}>{weather?.current.condition.text}</Text>
                        <Text style={styles.timeText}>Aujourd'hui • {weather?.location.localtime.split(' ')[1]}</Text>
                    </View>
                </ImageBackground>

                {/* Grille de Stats */}
                <View style={styles.grid}>
                    <StatBox label="Countrey" value={`${weather?.location.country}`} icon="🌍" />
                    <StatBox label=" Time" value={`${weather?.location.localtime.split(' ')[1]}`} icon="⏰" />
                    <StatBox label="Température" value={`${weather?.current.temp_c}°`} icon="🌡️" />
                    <StatBox label="Humidité" value={`${weather?.current.humidity}%`} icon="💧" />
                    <StatBox label="Vent" value={`${weather?.current.wind_kph} km/h ${weather?.current.wind_dir}`} icon="🌬️" />
                    <StatBox label="UV Index" value={`Modéré (${weather?.current.uv})`} icon="☀️" />
                </View>

                {/* Section Alertes */}
                <Text style={styles.sectionHeaderSmall}>Alertes Météo Spécifiques</Text>
                <Weatheralert current={weather?.current} />
            </ScrollView>
        </SafeAreaView>
    );
}

// Composant Interne: Petite Carte
const StatBox = ({ label, value, icon }: any) => (
    <View style={styles.card}>
        <Text style={styles.iconStyle}>{icon}</Text>
        <View>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{value}</Text>
        </View>
    </View>
);

// Composant Interne: Ligne d'alerte
const AlertRow = ({ title, subtitle, color, icon }: any) => (
    <View style={[styles.alertCard, { borderLeftColor: color }]}>
        <Text style={styles.iconStyle}>{icon}</Text>
        <View style={{ flex: 1 }}>
            <Text style={[styles.alertTitle, { color }]}>{title}</Text>
            <Text style={styles.alertSubtitle}>{subtitle}</Text>
        </View>
    </View>
);

// --- Styles Argon ---
const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#111827"
    },

    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "#111827"
    },

    navbar: {
        height: 65,
        backgroundColor: "#1f2a44",
        justifyContent: 'center',
        paddingHorizontal: 20,

        borderBottomWidth: 1,
        borderBottomColor: "#374151"
    },

    navTitle: {
        color: "#F9FAFB",
        fontSize: 20,
        fontWeight: '800'
    },

    content: {
        padding: 20
    },

    sectionHeader: {
        fontSize: 24,
        fontWeight: '800',
        color: "#F9FAFB",
        marginTop: 10
    },

    locationSubText: {
        fontSize: 14,
        color: "#9CA3AF",
        marginBottom: 20
    },

    mainCard: {
        height: 190,
        marginBottom: 25,
        borderRadius: 22,
        overflow: "hidden",

        borderLeftWidth: 6,
        borderLeftColor: "#22d3ee",

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 8
    },

    overlay: {
        flex: 1,
        padding: 20,
        backgroundColor: 'rgba(0,0,0,0.25)',
        justifyContent: 'center'
    },

    mainTemp: {
        fontSize: 58,
        fontWeight: '900',
        color: "#FFFFFF"
    },

    conditionText: {
        fontSize: 20,
        color: "#E5E7EB",
        fontWeight: '600'
    },

    timeText: {
        fontSize: 14,
        color: "#D1D5DB",
        marginTop: 5
    },

    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between'
    },

    card: {
        width: (width - 55) / 2,
        backgroundColor: "#1f2a44",
        borderRadius: 20,
        padding: 18,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,

        borderLeftWidth: 5,
        borderLeftColor: "#22d3ee",

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.35,
        shadowRadius: 8,
        elevation: 6
    },

    label: {
        fontSize: 11,
        color: "#9CA3AF",
        textTransform: 'uppercase'
    },

    value: {
        fontSize: 15,
        fontWeight: '800',
        color: "#F9FAFB"
    },

    iconStyle: {
        fontSize: 26,
        marginRight: 12
    },

    sectionHeaderSmall: {
        fontSize: 17,
        fontWeight: '800',
        color: "#F9FAFB",
        marginVertical: 15
    },

    alertCard: {
        backgroundColor: "#1f2a44",
        padding: 15,
        borderRadius: 18,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        borderLeftWidth: 5,

        shadowColor: "#000",
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5
    },

    alertTitle: {
        fontSize: 15,
        fontWeight: '800'
    },

    alertSubtitle: {
        fontSize: 13,
        color: "#9CA3AF"
    }

});