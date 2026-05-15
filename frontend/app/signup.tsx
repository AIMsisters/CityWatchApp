import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { registerUser } from "../services/authService";

import { styles } from "../styles/signupStyles";

import { router } from "expo-router";

export default function SignupScreen() {

  // =========================
  // STATES
  // =========================

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  // =========================
  // PASSWORD VALIDATION
  // =========================

  const hasUpperCase =
    /[A-Z]/.test(password);

  const hasLowerCase =
    /[a-z]/.test(password);

  const hasNumber =
    /[0-9]/.test(password);

  const hasMinLength =
    password.length >= 8;

  const isStrongPassword =
    hasUpperCase &&
    hasLowerCase &&
    hasNumber &&
    hasMinLength;

  // =========================
  // EMAIL VALIDATION
  // =========================

  const isValidEmail = (
    email: string
  ) => {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      email
    );

  };

  // =========================
  // HANDLE SIGNUP
  // =========================

  const handleSignup = async () => {

    // EMPTY FIELDS
    if (
      !name ||
      !email ||
      !password ||
      !confirmPassword
    ) {

      return Alert.alert(
        "Missing Fields",
        "Please fill in all fields"
      );

    }

    // EMAIL VALIDATION
    if (!isValidEmail(email)) {

      return Alert.alert(
        "Invalid Email",
        "Please enter a valid email address"
      );

    }

    // PASSWORD MATCH
    if (
      password !== confirmPassword
    ) {

      return Alert.alert(
        "Password Error",
        "Passwords do not match"
      );

    }

    // STRONG PASSWORD
    if (!isStrongPassword) {

      return Alert.alert(
        "Weak Password",
        "Please create a stronger password"
      );

    }

    try {

      const data =
        await registerUser(
          name,
          email,
          password
        );

      console.log(data);

      Alert.alert(

        "Verification Required",

        "A verification code has been sent to your email.",

        [

          {

            text: "Verify",

            onPress: () =>

              router.push({

                pathname:
                  "/verify-email",

                params: { email },

              }),

          },

        ]

      );

    } catch (error: any) {

      const message =
        error.response?.data?.message;

      // EMAIL EXISTS
      if (
        message ===
        "Email already exists"
      ) {

        return Alert.alert(

          "Account Already Exists",

          "This email is already registered. Please login instead."

        );

      }

      // INVALID EMAIL
      if (
        message ===
        "Invalid email format"
      ) {

        return Alert.alert(

          "Invalid Email",

          "Please enter a valid email address."

        );

      }

      // DEFAULT ERROR
      Alert.alert(

        "Signup Failed",

        message ||
          "Something went wrong"

      );

    }

  };

  // =========================
  // UI
  // =========================

  return (

    <ScrollView
      contentContainerStyle={
        styles.container
      }
      showsVerticalScrollIndicator={
        false
      }
    >

      {/* CLOSE BUTTON */}
      <TouchableOpacity
        style={styles.closeButton}
        onPress={() =>
          router.push("/login")
        }
      >

        <Ionicons
          name="close"
          size={28}
          color="#032B5B"
        />

      </TouchableOpacity>

      {/* TITLE */}
      <Text style={styles.title}>
        Create Account
      </Text>

      <Text style={styles.subtitle}>
        Join CityWatch and help
        improve your city.
      </Text>

      {/* FULL NAME */}
      <TextInput
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      {/* EMAIL */}
      <TextInput
        placeholder="Email Address"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={styles.input}
      />

      {/* PASSWORD */}
      <View
        style={
          styles.passwordContainer
        }
      >

        <TextInput
          placeholder="Create Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={
            !showPassword
          }
          style={
            styles.passwordInput
          }
        />

        <TouchableOpacity
          onPress={() =>
            setShowPassword(
              !showPassword
            )
          }
        >

          <Ionicons
            name={
              showPassword
                ? "eye-off-outline"
                : "eye-outline"
            }
            size={22}
            color="#6B7280"
          />

        </TouchableOpacity>

      </View>

      {/* CONFIRM PASSWORD */}
      <View
        style={
          styles.passwordContainer
        }
      >

        <TextInput
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={
            setConfirmPassword
          }
          secureTextEntry={
            !showConfirmPassword
          }
          style={
            styles.passwordInput
          }
        />

        <TouchableOpacity
          onPress={() =>
            setShowConfirmPassword(
              !showConfirmPassword
            )
          }
        >

          <Ionicons
            name={
              showConfirmPassword
                ? "eye-off-outline"
                : "eye-outline"
            }
            size={22}
            color="#6B7280"
          />

        </TouchableOpacity>

      </View>

      {/* PASSWORD RULES */}
      <View
        style={
          styles.instructionsContainer
        }
      >

        <Text
          style={
            styles.instructionsTitle
          }
        >
          Password must contain:
        </Text>

        <Text
          style={[
            styles.rule,
            hasUpperCase &&
              styles.validRule,
          ]}
        >
          • One uppercase letter
        </Text>

        <Text
          style={[
            styles.rule,
            hasLowerCase &&
              styles.validRule,
          ]}
        >
          • One lowercase letter
        </Text>

        <Text
          style={[
            styles.rule,
            hasNumber &&
              styles.validRule,
          ]}
        >
          • One number
        </Text>

        <Text
          style={[
            styles.rule,
            hasMinLength &&
              styles.validRule,
          ]}
        >
          • Minimum 8 characters
        </Text>

      </View>

      {/* SIGNUP BUTTON */}
      <TouchableOpacity
        onPress={handleSignup}
        style={styles.button}
      >

        <Text
          style={styles.buttonText}
        >
          Create Account
        </Text>

      </TouchableOpacity>

    </ScrollView>

  );

}