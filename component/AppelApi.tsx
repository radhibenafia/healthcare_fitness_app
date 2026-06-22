import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { getArticleById, Article } from '../services/articleservice'; // Ajustez le chemin
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function AppelApi() {
    const route = useRoute();
    const navigation = useNavigation();
    const params = route.params as { number: number } | undefined;
    const [article, setArticle] = useState<Article | null>(null);

    useEffect(() => {
        if (params?.number) {
            const data = getArticleById(params.number);
            setArticle(data);
        }
    }, [params?.number]);

    if (!article) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>Article non trouvé</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.mainContainer} contentContainerStyle={styles.contentContainer}>
            {/* Image d'en-tête avec bordure Cyan */}
            <View style={styles.imageWrapper}>
                <Image source={{ uri: article.image }} style={styles.headerImage} />
                <View style={styles.overlay}>
                    <Text style={styles.title}>{article.title}</Text>
                </View>
            </View>

            {/* Corps de l'article dans une carte Argon */}
            <View style={styles.articleCard}>
                <Text style={styles.bodyText}>{article.content}</Text>

                <View style={styles.footerInfo}>
                    <View style={styles.sourceTag}>
                        <Ionicons name="calendar-outline" size={14} color="#00d4ff" />
                        <Text style={styles.metaText}>{article.date}</Text>
                    </View>
                    <Text style={styles.metaText}>Source: {article.source}</Text>
                </View>
            </View>


        </ScrollView>
    );
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#1a1f3c', // Fond Bleu Nuit
    },
    contentContainer: {
        paddingBottom: 30,
    },
    center: {
        flex: 1,
        backgroundColor: '#1a1f3c',
        alignItems: 'center',
        justifyContent: 'center',
    },
    imageWrapper: {
        margin: 15,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: '#00d4ff', // Bordure Cyan
        overflow: 'hidden',
        height: 250,
        elevation: 10,
    },
    headerImage: {
        width: '100%',
        height: '100%',
    },
    overlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        padding: 15,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
    },
    articleCard: {
        backgroundColor: '#22284d',
        margin: 15,
        padding: 20,
        borderRadius: 15,
        borderLeftWidth: 4,
        borderLeftColor: '#00d4ff', // Accent Cyan sur le côté
    },
    bodyText: {
        fontSize: 16,
        color: '#d1d1d1',
        lineHeight: 24,
        marginBottom: 20,
    },
    footerInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.1)',
        paddingTop: 15,
    },
    sourceTag: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    metaText: {
        fontSize: 12,
        color: '#00d4ff',
        marginLeft: 5,
    },
    actionButton: {
        backgroundColor: '#00d4ff',
        marginHorizontal: 15,
        height: 50,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
        shadowColor: '#00d4ff',
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 5,
    },
    actionButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    error: {
        color: '#ff4d4d',
        fontSize: 18,
    },
});