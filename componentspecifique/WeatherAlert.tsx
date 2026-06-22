import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface WeatherCurrent {
    temp_c: number;
    humidity: number;
    uv: number;
    wind_kph: number;
    wind_dir: string;
    precip_mm: number;
    feelslike_c: number;
}

interface WeatherAlertsProps {
    current: WeatherCurrent;
}

export default function WeatherAlerts({ current }: WeatherAlertsProps) {
    const alerts: Array<{ title: string; subtitle: string; color: string; icon: string }> = [];

    // Température élevée
    if (current.temp_c >= 20) {
        alerts.push({
            title: "Alerte Chaleur",
            subtitle: `Il fait très chaud (${current.temp_c}°C), pensez à vous hydrater`,
            color: "#F5365C",
            icon: "🔥",
        });
    } else if (current.temp_c <= 5) {
        alerts.push({
            title: "Alerte Froid",
            subtitle: `Température basse (${current.temp_c}°C), habillez-vous chaudement`,
            color: "#2DCE89",
            icon: "❄️",
        });
    }

    // Humidité faible
    if (current.humidity < 0) {
        alerts.push({
            title: "Air sec",
            subtitle: `Humidité faible (${current.humidity}%), risque de sécheresse cutanée`,
            color: "#11CDEF",
            icon: "💧",
        });
    }

    // UV élevé
    if (current.uv > 0) {
        alerts.push({
            title: "UV Élevé",
            subtitle: `UV index ${current.uv}, pensez à protéger votre peau`,
            color: "#FB6340",
            icon: "☀️",
        });
    }

    // Vent fort
    if (current.wind_kph > 0) {
        alerts.push({
            title: "Vent Fort",
            subtitle: `Vent ${current.wind_kph} km/h (${current.wind_dir}), prudence à l'extérieur`,
            color: "#F5365C",
            icon: "🌬️",
        });
    }

    // Pluie
    if (current.precip_mm > 5) {
        alerts.push({
            title: "Pluie",
            subtitle: `Précipitations ${current.precip_mm} mm, prenez un parapluie`,
            color: "#5E72E4",
            icon: "🌧️",
        });
    }

    // Aucun alertes
    if (alerts.length === 0) {
        alerts.push({
            title: "Pas d'alertes",
            subtitle: "Le temps est calme pour le moment",
            color: "#2DCE89",
            icon: "✅",
        });
    }

    return (
        <View>
            {alerts.map((alert, index) => (
                <View key={index} style={[styles.alertCard, { borderLeftColor: alert.color }]}>
                    <Text style={styles.iconStyle}>{alert.icon}</Text>
                    <View style={{ flex: 1 }}>
                        <Text style={[styles.alertTitle, { color: alert.color }]}>{alert.title}</Text>
                        <Text style={styles.alertSubtitle}>{alert.subtitle}</Text>
                    </View>
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    alertCard: {
        backgroundColor: '#FFF',
        padding: 15,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        borderLeftWidth: 5,
        shadowColor: "#000",
        shadowOpacity: 0.03,
        shadowRadius: 4,
        elevation: 1,
    },
    alertTitle: { fontSize: 14, fontWeight: 'bold' },
    alertSubtitle: { fontSize: 12, color: '#525F7F' },
    iconStyle: { fontSize: 24, marginRight: 12 },
});