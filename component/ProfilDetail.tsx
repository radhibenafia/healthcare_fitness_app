import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

interface UserProfile {
    nom: string;
    prenom: string;
    email: string;
    telephone: string;
    age: string;
    ville: string;
}

export default function ProfilDetail() {
    const navigation = useNavigation<NativeStackNavigationProp<any>>();
    const [profile, setProfile] = useState<UserProfile>({
        nom: 'Benafia',
        prenom: 'Radhi',
        email: 'radhi.benafia@email.com',
        telephone: '+21612345678',
        age: '25',
        ville: 'Tunis',
    });

    const [isEditing, setIsEditing] = useState(false);


    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>📋 Profil Détaillé</Text>

            <View style={styles.profileCard}>
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Nom :</Text>
                    {isEditing ? (
                        <TextInput
                            style={styles.input}
                            value={profile.nom}
                            onChangeText={(text) => setProfile({ ...profile, nom: text })}
                        />
                    ) : (
                        <Text style={styles.value}>{profile.nom}</Text>
                    )}
                </View>

                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Prénom :</Text>
                    {isEditing ? (
                        <TextInput
                            style={styles.input}
                            value={profile.prenom}
                            onChangeText={(text) => setProfile({ ...profile, prenom: text })}
                        />
                    ) : (
                        <Text style={styles.value}>{profile.prenom}</Text>
                    )}
                </View>

                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Email :</Text>
                    {isEditing ? (
                        <TextInput
                            style={styles.input}
                            value={profile.email}
                            onChangeText={(text) => setProfile({ ...profile, email: text })}
                        />
                    ) : (
                        <Text style={styles.value}>{profile.email}</Text>
                    )}
                </View>

                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Téléphone :</Text>
                    {isEditing ? (
                        <TextInput
                            style={styles.input}
                            value={profile.telephone}
                            onChangeText={(text) => setProfile({ ...profile, telephone: text })}
                        />
                    ) : (
                        <Text style={styles.value}>{profile.telephone}</Text>
                    )}
                </View>

                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Âge :</Text>
                    {isEditing ? (
                        <TextInput
                            style={styles.input}
                            value={profile.age}
                            onChangeText={(text) => setProfile({ ...profile, age: text })}
                        />
                    ) : (
                        <Text style={styles.value}>{profile.age}</Text>
                    )}
                </View>

                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Ville :</Text>
                    {isEditing ? (
                        <TextInput
                            style={styles.input}
                            value={profile.ville}
                            onChangeText={(text) => setProfile({ ...profile, ville: text })}
                        />
                    ) : (
                        <Text style={styles.value}>{profile.ville}</Text>
                    )}
                </View>
            </View>

            <View style={styles.buttonGroup}>
                <TouchableOpacity
                    style={[styles.button, isEditing ? styles.buttonSave : styles.buttonEdit]}
                    onPress={() => setIsEditing(!isEditing)}
                >
                    <Text style={styles.buttonText}>
                        {isEditing ? '💾 Enregistrer' : '✏️ Modifier'}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.buttonBack}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.buttonText}>← Retour</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#f5f5f5',
        paddingBottom: 40,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: '#333',
    },
    profileCard: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 15,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    fieldGroup: {
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        paddingBottom: 10,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
        marginBottom: 5,
    },
    value: {
        fontSize: 16,
        color: '#333',
    },
    input: {
        fontSize: 16,
        color: '#333',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 5,
        padding: 10,
        backgroundColor: '#f9f9f9',
    },
    buttonGroup: {
        flexDirection: 'row',
        gap: 10,
        justifyContent: 'space-between',
    },
    button: {
        flex: 1,
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonEdit: {
        backgroundColor: '#4CAF50',
    },
    buttonSave: {
        backgroundColor: '#2196F3',
    },
    buttonBack: {
        flex: 1,
        backgroundColor: '#757575',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
});
