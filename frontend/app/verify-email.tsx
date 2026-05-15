import React, { useState } from "react";

import {

  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,

} from "react-native";

import { router, useLocalSearchParams }
from "expo-router";

import { verifyEmail }
from "../services/authService";

import { styles }
from "../styles/verifyEmailStyles";

export default function
VerifyEmailScreen() {

  const { email } =
    useLocalSearchParams();

  const [code, setCode] =
    useState("");

  const handleVerify =
    async () => {

      if (!code) {

        return Alert.alert(
          "Missing Code",
          "Please enter verification code"
        );

      }

      try {

        const data =
          await verifyEmail(

            email as string,

            code

          );

        Alert.alert(

          "Success",

          data.message,

          [

            {
              text: "Login",
              onPress: () =>
                router.push("/login"),
            },

          ]

        );

      } catch (error: any) {

        Alert.alert(

          "Error",

          error.response?.data?.message
          || "Verification failed"

        );

      }

    };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Verify Email
      </Text>

      <Text style={styles.subtitle}>

        Enter the 6-digit code
        sent to your email.

      </Text>

      <TextInput
        placeholder="123456"
        value={code}
        onChangeText={setCode}
        keyboardType="number-pad"
        maxLength={6}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleVerify}
      >

        <Text style={styles.buttonText}>
          Verify Account
        </Text>

      </TouchableOpacity>

    </View>

  );

}