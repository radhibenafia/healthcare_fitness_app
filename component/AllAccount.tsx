import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    ActivityIndicator,
    Dimensions,
    TouchableOpacity,
    Image
} from "react-native";

import { useRoute, useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";

import {
    collection,
    query,
    where,
    getDocs
} from "firebase/firestore";

import { db } from "../config/firebase";

const { width } = Dimensions.get("window");

type User = {
    id: string
    email: string
    name?: string
    job?: string
    age?: number
    image?: string | null
}

export default function AllAccount() {

    const route = useRoute();
    const navigation = useNavigation<any>();

    const params = route.params as { email?: string; name?: string } | undefined;

    const email = params?.email;
    const name = params?.name;

    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchUsers = async () => {

            try {

                if (!email) return;

                const q = query(
                    collection(db, "Login"),
                    where("email", "!=", email)
                );

                const snap = await getDocs(q);

                let list: User[] = [];

                for (const docu of snap.docs) {

                    const userData = {
                        id: docu.id,
                        ...docu.data()
                    } as User;

                    // récupérer toutes les images de cet email
                    const imgQuery = query(
                        collection(db, "Image"),
                        where("email", "==", userData.email)
                    );

                    const imgSnap = await getDocs(imgQuery);

                    let imageUrl: string | null = null;

                    if (!imgSnap.empty) {

                        const images = imgSnap.docs.map(d => d.data() as any);

                        // trier par date
                        images.sort(
                            (a, b) =>
                                (b.createdAt?.seconds || 0) -
                                (a.createdAt?.seconds || 0)
                        );

                        imageUrl = images[0]?.url;
                    }

                    list.push({
                        ...userData,
                        image: imageUrl
                    });
                }

                setUsers(list);

            } catch (err) {

                console.log("Erreur fetch users:", err);

            } finally {

                setLoading(false);

            }

        };

        fetchUsers();

    }, [email]);



    const openChat = (otherEmail: string) => {

        navigation.navigate("chatScreen", {
            email1: email,
            email2: otherEmail
        });

    };



    const renderItem = ({ item }: { item: User }) => (

        <TouchableOpacity onPress={() => openChat(item.email)}>

            <View style={styles.card}>

                <View style={styles.row}>

                    <Image
                        source={{
                            uri:
                                item.image ??
                                "https://i.imgur.com/6VBx3io.png"
                        }}
                        style={styles.avatar}
                    />

                    <View style={{ marginLeft: 15 }}>

                        <Text style={styles.name}>{item.name}</Text>

                        <Text style={styles.info}>
                            📧 {item.email}
                        </Text>

                        <Text style={styles.info}>
                            💼 {item.job}
                        </Text>

                        <Text style={styles.info}>
                            🎂 {item.age} ans
                        </Text>

                    </View>

                </View>

            </View>

        </TouchableOpacity>

    );



    if (loading) {

        return (

            <LinearGradient
                colors={["#0f172a", "#111827", "#1f2937"]}
                style={styles.container}
            >

                <ActivityIndicator size="large" color="#fff" />

            </LinearGradient>

        );

    }



    return (

        <LinearGradient
            colors={["#0f172a", "#111827", "#1f2937"]}
            style={styles.container}
        >

            <Text style={styles.title}>
                Hi {name} 👋
            </Text>

            <FlatList
                data={users}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
            />

        </LinearGradient>

    );

}



const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#111827",
        paddingTop: 60,
        paddingHorizontal: 20
    },

    title: {
        fontSize: 28,
        fontWeight: "900",
        color: "#F9FAFB",
        marginBottom: 25
    },

    card: {
        width: width - 40,
        backgroundColor: "#1f2a44",
        padding: 20,
        borderRadius: 22,
        marginBottom: 15,

        borderLeftWidth: 5,
        borderLeftColor: "#22d3ee",

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
        elevation: 8
    },

    row: {
        flexDirection: "row",
        alignItems: "center"
    },

    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 2,
        borderColor: "#22d3ee"
    },

    name: {
        fontSize: 20,
        fontWeight: "800",
        color: "#F9FAFB",
        marginBottom: 8
    },

    info: {
        color: "#D1D5DB",
        fontSize: 14,
        marginTop: 2
    }

});