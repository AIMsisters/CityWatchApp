import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";

import { styles } from "../styles/loginStyle";

import { router } from "expo-router";

import { loginUser } from "../services/authService";

import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen() {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const waveAnim = useRef(
    new Animated.Value(0)
  ).current;

  useEffect(() => {

    Animated.loop(

      Animated.sequence([

        Animated.timing(waveAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),

        Animated.timing(waveAnim, {
          toValue: -1,
          duration: 400,
          useNativeDriver: true,
        }),

        Animated.timing(waveAnim, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),

      ])

    ).start();

  }, []);

  const rotate =
    waveAnim.interpolate({
      inputRange: [-1, 1],
      outputRange: [
        "-20deg",
        "20deg",
      ],
    });

     //Login Function

  const handleLogin = async () => {

    // EMPTY FIELDS
    if (!email || !password) {

      return Alert.alert(
        "Missing Fields",
        "Please enter email and password"
      );

    }

    try {

      setLoading(true);

      // LOGIN USER
      const data =
        await loginUser(
          email,
          password
        );

      // SAVE USER DATA
      await AsyncStorage.setItem(
        "user",
        JSON.stringify(data)
      );

      console.log(data);

      router.replace("/home");

    } catch (error: any) {

      Alert.alert(
        "Login Failed",
        error.response?.data?.message ||
          "Invalid email or password"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <SafeAreaView
      style={styles.safeArea}
    >

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : undefined
        }
      >

        <ScrollView
          contentContainerStyle={
            styles.scrollContainer
          }
          showsVerticalScrollIndicator={
            false
          }
        >

          <View
            style={styles.container}
          >

            {/* HEADER */}
            <View
              style={styles.header}
            >

              <View
                style={
                  styles.welcomeRow
                }
              >

                <Text
                  style={styles.title}
                >
                  Welcome Back
                </Text>

                <Animated.Text
                  style={[
                    styles.waveEmoji,
                    {
                      transform: [
                        { rotate },
                      ],
                    },
                  ]}
                >
                  👋
                </Animated.Text>

              </View>

              <Text
                style={
                  styles.subtitle
                }
              >
                Login to continue
              </Text>

            </View>

            {/* EMAIL */}
            <View
              style={
                styles.inputContainer
              }
            >

              <Text
                style={styles.label}
              >
                Email
              </Text>

              <TextInput
                placeholder="Enter your email"
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
              />

            </View>

            {/* PASSWORD */}
            <View
              style={
                styles.inputContainer
              }
            >

              <Text
                style={styles.label}
              >
                Password
              </Text>

              <View
                style={
                  styles.passwordWrapper
                }
              >

                <TextInput
                  placeholder="Enter your password"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={
                    !showPassword
                  }
                  style={
                    styles.passwordInput
                  }
                  value={password}
                  onChangeText={
                    setPassword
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
                    color="#9CA3AF"
                  />

                </TouchableOpacity>

              </View>

            </View>

            {/* FORGOT PASSWORD */}
            <TouchableOpacity
              style={
                styles.forgotContainer
              }
              onPress={() =>
                router.push(
                  "/forgot-password"
                )
              }
            >

              <Text
                style={
                  styles.forgotText
                }
              >
                Forgot password?
              </Text>

            </TouchableOpacity>

            {/* LOGIN BUTTON */}
            <TouchableOpacity
              style={
                styles.loginButton
              }
              onPress={handleLogin}
              disabled={loading}
            >

              <Text
                style={
                  styles.loginButtonText
                }
              >
                {loading
                  ? "Logging in..."
                  : "Login"}
              </Text>

            </TouchableOpacity>

            {/* SIGN UP */}
            <View
              style={
                styles.signupContainer
              }
            >

              <Text
                style={
                  styles.signupText
                }
              >
                Don't have an account?
              </Text>

              <TouchableOpacity
                onPress={() =>
                  router.push(
                    "/signup"
                  )
                }
              >

                <Text
                  style={
                    styles.signupLink
                  }
                >
                  Sign up
                </Text>

              </TouchableOpacity>

            </View>

          </View>

        </ScrollView>

      </KeyboardAvoidingView>

    </SafeAreaView>

  );

}