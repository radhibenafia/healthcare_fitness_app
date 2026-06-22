// GPSMapScreen.tsx
import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    Dimensions,
    ActivityIndicator
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { LinearGradient } from "expo-linear-gradient";

const { width, height } = Dimensions.get("window");

export default function GPSMapScreen() {
    const [location, setLocation] = useState<Location.LocationObjectCoords | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let subscription: Location.LocationSubscription;

        (async () => {
            try {
                // Demande de permission GPS
                const { status } = await Location.requestForegroundPermissionsAsync();
                if (status !== "granted") {
                    setErrorMsg("Permission GPS refusée");
                    setLoading(false);
                    return;
                }

                // Abonnement à la position pour GPS en temps réel
                subscription = await Location.watchPositionAsync(
                    {
                        accuracy: Location.Accuracy.Highest,
                        timeInterval: 1000, // mise à jour toutes les secondes
                        distanceInterval: 1, // dès qu'on bouge de 1 m
                    },
                    (loc) => {
                        setLocation(loc.coords);
                        setLoading(false);
                    }
                );
            } catch (error) {
                setErrorMsg("Impossible de récupérer la position actuelle. Vérifiez le GPS et la connexion.");
                setLoading(false);
            }
        })();

        return () => {
            subscription && subscription.remove();
        };
    }, []);

    if (loading) {
        return (
            <ActivityIndicator
                size="large"
                color="#5E72E4"
                style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
            />
        );
    }

    if (errorMsg) {
        return (
            <SafeAreaView style={styles.container}>
                <Text>{errorMsg}</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>


            {location && (
                <>
                    <MapView
                        style={styles.map}
                        region={{
                            latitude: location.latitude,
                            longitude: location.longitude,
                            latitudeDelta: 0.01,
                            longitudeDelta: 0.01,
                        }}
                        showsUserLocation
                        showsMyLocationButton
                    >
                        <Marker
                            coordinate={{ latitude: location.latitude, longitude: location.longitude }}
                            title="Vous êtes ici"
                        />
                    </MapView>


                </>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8F9FE",
    },
    header: {
        padding: 20,
        borderRadius: 12,
    },
    headerTitle: {
        fontSize: 22,
        color: "#fff",
        fontWeight: "bold",
        textAlign: "center"
    },
    map: {
        width: width - 110,
        height: height * 0.7,
        margin: 16,
        borderRadius: 12
    },
    card: {
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 12,
        marginHorizontal: 16,
        elevation: 3
    },
    label: {
        fontSize: 16,
        fontWeight: "600",
        color: "#8898AA"
    },
    value: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#5E72E4",
        marginBottom: 10
    }
});