import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    SafeAreaView,
    TouchableOpacity,
    Switch,
    StatusBar,
    ScrollView,
} from 'react-native';

// Types pour les composants de lignes
interface MenuRowProps {
    icon: string;
    title: string;
    subtitle: string;
}

interface PermissionRowProps {
    icon: string;
    label: string;
    value: boolean;
    onValueChange: (val: boolean) => void;
}

export default function PrivacyScreen() {
    const [locationEnabled, setLocationEnabled] = useState(true);
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />
            <ScrollView contentContainerStyle={styles.content}>

                {/* Header */}
                <Text style={styles.headerTitle}>CONFIDENTIALITÉ</Text>

                {/* Section Confidentialité */}
                <View style={styles.section}>
                    <MenuRow
                        icon="🔒"
                        title="Données chiffrées"
                        subtitle="AES-256 encryption"
                    />
                    <MenuRow
                        icon="👁️"
                        title="Partage de données"
                        subtitle="Contrôlez l'accès"
                    />
                    <MenuRow
                        icon="📄"
                        title="Politique de confidentialité"
                        subtitle="Lire la politique"
                    />
                </View>

                {/* Section Permissions */}
                <Text style={styles.subHeader}>PERMISSIONS</Text>

                <View style={styles.section}>
                    <PermissionRow
                        icon="🌍"
                        label="Localisation"
                        value={locationEnabled}
                        onValueChange={setLocationEnabled}
                    />
                    <PermissionRow
                        icon="📫"
                        label="Notifications"
                        value={notificationsEnabled}
                        onValueChange={setNotificationsEnabled}
                    />
                </View>

                {/* Bouton Accepter Tout */}
                <TouchableOpacity style={styles.mainButton}>
                    <Text style={styles.mainButtonText}>Accepter tout</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
}

// --- Composants Internes ---

const MenuRow: React.FC<MenuRowProps> = ({ icon, title, subtitle }) => (
    <TouchableOpacity style={styles.card}>
        <View style={styles.accentBorder} />
        <View style={styles.cardContent}>
            <Text style={styles.icon}>{icon}</Text>
            <View>
                <Text style={styles.cardTitle}>{title}</Text>
                <Text style={styles.cardSubtitle}>{subtitle}</Text>
            </View>
        </View>
    </TouchableOpacity>
);

const PermissionRow: React.FC<PermissionRowProps> = ({ icon, label, value, onValueChange }) => (
    <View style={styles.permissionCard}>
        <View style={styles.permissionLeft}>
            <Text style={styles.iconSmall}>{icon}</Text>
            <Text style={styles.permissionLabel}>{label}</Text>
        </View>
        <Switch
            trackColor={{ false: '#1A212E', true: '#00BCD4' }}
            thumbColor={value ? '#FFFFFF' : '#f4f3f4'}
            ios_backgroundColor="#1A212E"
            onValueChange={onValueChange}
            value={value}
        />
    </View>
);

// --- Styles ---

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#050A19', // Fond bleu très foncé
    },
    content: {
        padding: 24,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '900',
        color: '#4DD0E1',
        letterSpacing: 1.5,
        marginBottom: 30,
        marginTop: 20,
    },
    subHeader: {
        fontSize: 18,
        fontWeight: '800',
        color: '#4DD0E1',
        letterSpacing: 1,
        marginTop: 30,
        marginBottom: 20,
    },
    section: {
        gap: 15,
    },
    card: {
        backgroundColor: '#161B2B',
        borderRadius: 12,
        flexDirection: 'row',
        height: 85,
        overflow: 'hidden',
        elevation: 5,
    },
    accentBorder: {
        width: 6,
        backgroundColor: '#00BCD4', // Bordure néon sur le côté
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
    },
    icon: {
        fontSize: 30,
        marginRight: 15,
    },
    cardTitle: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    cardSubtitle: {
        color: '#8A96A8',
        fontSize: 13,
        marginTop: 4,
    },
    permissionCard: {
        backgroundColor: '#161B2B',
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 18,
    },
    permissionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconSmall: {
        fontSize: 20,
        marginRight: 12,
    },
    permissionLabel: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '500',
    },
    mainButton: {
        backgroundColor: '#00BCD4',
        borderRadius: 25,
        height: 55,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 40,
        marginBottom: 20,
    },
    mainButtonText: {
        color: '#050A19',
        fontSize: 18,
        fontWeight: '900',
    },
});