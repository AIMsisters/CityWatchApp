import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";

import { router } from "expo-router";

import { styles } from "../styles/forgotPasswordStyles";

export default function ForgotPasswordScreen() {

  const [email, setEmail] = useState("");

  const handleReset = () => {

    if (!email) {

      return Alert.alert(
        "Missing Email",
        "Please enter your email address"
      );

    }

    Alert.alert(
      "Reset Link Sent",
      "Password reset instructions have been sent to your email."
    );

  };

  return (

    <SafeAreaView style={styles.safeArea}>

      <View style={styles.container}>

        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >

          <Ionicons
            name="arrow-back"
            size={28}
            color="#032B5B"
          />

        </TouchableOpacity>

        {/* Title */}
        <Text style={styles.title}>
          Forgot Password
        </Text>

        <Text style={styles.subtitle}>
          Enter your email and we’ll send you
          instructions to reset your password.
        </Text>

        {/* Email Input */}
        <TextInput
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
        />

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleReset}
        >

          <Text style={styles.buttonText}>
            Send Reset Link
          </Text>

        </TouchableOpacity>

      </View>

    </SafeAreaView>

  );
}