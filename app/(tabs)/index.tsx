import * as Location from "expo-location";
import React, { useState } from "react";
import { Button, Dimensions, StyleSheet, Text, View } from "react-native";
import MapView, { Marker, Region, UrlTile } from "react-native-maps";

type Coordinates = {
  latitude: number;
  longitude: number;
};

const { height } = Dimensions.get("window");

export default function HomeScreen() {
  const [location, setLocation] = useState<Coordinates | null>(null);
  const [marker, setMarker] = useState<Coordinates | null>(null);

  const getLocation = async (): Promise<void> => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Permission denied! Please allow location access");
      return;
    }

    const loc = await Location.getCurrentPositionAsync();

    const coords = {
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    };

    setLocation(coords);
    setMarker(coords);
  };

  const region: Region | undefined = location
    ? {
      latitude: location.latitude,
      longitude: location.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    }
    : undefined;

  return (
    <View style={styles.container}>
      {!location ? (
        <View style={styles.center}>
          <Button title="Get Geo Location" onPress={getLocation} />
        </View>
      ) : (
        <>
          <MapView
            style={styles.map}
            initialRegion={region}

            onPress={(e) => {
              setMarker(e.nativeEvent.coordinate);
            }}
          >
            <UrlTile
              urlTemplate="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {marker && (
              <Marker
                coordinate={marker}
                title="My Location"
                draggable
                onDragEnd={(e) => {
                  setMarker(e.nativeEvent.coordinate);
                }}
              />
            )}
          </MapView>

          <View style={styles.info}>
            <View style={styles.info}>
              <Text>Device Location:</Text>
              <Text>Lat: {location?.latitude}</Text>
              <Text>Lng: {location?.longitude}</Text>

              <Text style={{ marginTop: 10 }}>Marker Position:</Text>
              <Text>Lat: {marker?.latitude}</Text>
              <Text>Lng: {marker?.longitude}</Text>

              <Button title="Refresh Location" onPress={getLocation} />
            </View>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  map: {
    width: "100%",
    height: height * 0.5,
  },
  info: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
});