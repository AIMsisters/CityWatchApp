import React, { useEffect } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { router } from "expo-router";

export default function SplashScreen() {

  useEffect(() => {

    // Navigate to onboarding after 3 seconds
    const timer = setTimeout(() => {
      router.replace("/onboarding");
    }, 3000);

    return () => clearTimeout(timer);

  }, []);

  return (
    <View style={styles.container}>

      <Image
        source={require("../assets/images/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>CityWatch</Text>

      <Text style={styles.tagline}>
        Report. Track. Improve.
      </Text>

      <Text style={styles.subtitle}>
        Better cities start with your voice.
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#032B5B",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  logo: {
    width: 160,
    height: 160,
    resizeMode: "contain",
    marginBottom: 20,
  },

  title: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 10,
  },

  tagline: {
    fontSize: 18,
    color: "#D6E4FF",
    marginBottom: 15,
  },

  subtitle: {
    fontSize: 16,
    color: "#FFFFFF",
    textAlign: "center",
    opacity: 0.8,
    lineHeight: 24,
  },

});