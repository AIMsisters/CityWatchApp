import React, {
  useState,
} from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  Ionicons,
} from "@expo/vector-icons";

import * as ImagePicker
from "expo-image-picker";

import * as Location
from "expo-location";

import AsyncStorage
from "@react-native-async-storage/async-storage";

import { router }
from "expo-router";

import { styles }
from "../styles/createReportStyles";

export default function CreateReportScreen() {

  // =========================
  // STATES
  // =========================

  const [title, setTitle] =
    useState("");

  const [
    category,
    setCategory,
  ] = useState("Water");

  const [
    description,
    setDescription,
  ] = useState("");

  const [image, setImage] =
    useState<string | null>(
      null
    );

  const [
    loading,
    setLoading,
  ] = useState(false);

  const categories = [
    "Water",
    "Electricity",
    "Roads",
    "Waste",
    "Network",
  ];

  const API_URL =
    "http://192.168.178.199:5000";

  // =========================
  // PICK IMAGE
  // =========================

  const pickImage =
    async () => {

      try {

        const permission =
          await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {

          return Alert.alert(
            "Permission Needed",
            "Please allow gallery access."
          );

        }

        const result =
          await ImagePicker.launchImageLibraryAsync({

            mediaTypes:
              ImagePicker.MediaTypeOptions.Images,

            allowsEditing: true,

            aspect: [4, 3],

            quality: 0.7,
          });

        if (!result.canceled) {

          setImage(
            result.assets[0].uri
          );

        }

      } catch (error) {

        console.log(error);

      }

    };

  // =========================
  // SUBMIT REPORT
  // =========================

  const submitReport =
    async () => {

      if (
        !title ||
        !category ||
        !description
      ) {

        return Alert.alert(
          "Missing Information",
          "Please complete all fields."
        );

      }

      try {

        setLoading(true);

        // =========================
        // GET USER
        // =========================

        const userData =
          await AsyncStorage.getItem(
            "user"
          );

        const user =
          userData
            ? JSON.parse(userData)
            : null;

        // =========================
        // GET LOCATION
        // =========================

        const {
          status,
        } =
          await Location.requestForegroundPermissionsAsync();

        if (
          status !== "granted"
        ) {

          return Alert.alert(
            "Permission Denied",
            "Location access is required."
          );

        }

        const currentLocation =
          await Location.getCurrentPositionAsync(
            {}
          );

        const {
          latitude,
          longitude,
        } =
          currentLocation.coords;

        // =========================
        // GET ADDRESS
        // =========================

        const address =
          await Location.reverseGeocodeAsync({
            latitude,
            longitude,
          });

        let fullLocation =
          "Unknown Location";

        if (
          address.length > 0
        ) {

          const city =
            address[0].city;

          const region =
            address[0].region;

          fullLocation =
            `${city}, ${region}`;

        }

        // =========================
        // SEND TO BACKEND
        // =========================

        const response =
          await fetch(
            `${API_URL}/api/create-report`,
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                title,
                category,
                description,
                image,
                location:
                  fullLocation,
                latitude,
                longitude,
                status: "Pending",
                userEmail:
                  user?.email,
              }),
            }
          );

        const data =
          await response.json();

        if (!response.ok) {

          return Alert.alert(
            "Error",
            data.message ||
              "Failed to submit report."
          );

        }

        // =========================
        // SUCCESS
        // =========================

        Alert.alert(
          "Success",
          "Report submitted successfully."
        );

        // CLEAR FORM

        setTitle("");
        setDescription("");
        setImage(null);

        router.back();

      } catch (error) {

        console.log(error);

        Alert.alert(
          "Error",
          "Something went wrong."
        );

      } finally {

        setLoading(false);

      }

    };

  return (

    <SafeAreaView
      style={styles.container}
    >

      {/* HEADER */}
      <View style={styles.header}>

        <TouchableOpacity
          onPress={() =>
            router.back()
          }
        >

          <Ionicons
            name="arrow-back"
            size={26}
            color="#032B5B"
          />

        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Create Report
        </Text>

        <View style={{ width: 26 }} />

      </View>

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }

        contentContainerStyle={
          styles.scrollContent
        }
      >

        {/* TOP CARD */}
        <View style={styles.topCard}>

          <Text style={styles.topTitle}>
            Report a City Issue
          </Text>

          <Text style={styles.topSubtitle}>
            Help improve your community by reporting problems around you.
          </Text>

        </View>

        {/* TITLE */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Report Title
          </Text>

          <TextInput
            placeholder="Water outage in Khomasdal"
            value={title}
            onChangeText={setTitle}
            style={styles.input}
            placeholderTextColor="#9CA3AF"
          />

        </View>

        {/* CATEGORY */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Category
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={
              false
            }
          >

            {categories.map(
              (item) => (

                <TouchableOpacity
                  key={item}

                  style={[
                    styles.categoryButton,

                    category === item &&
                      styles.activeCategory,
                  ]}

                  onPress={() =>
                    setCategory(item)
                  }
                >

                  <Text
                    style={[
                      styles.categoryText,

                      category === item &&
                        styles.activeCategoryText,
                    ]}
                  >
                    {item}
                  </Text>

                </TouchableOpacity>

              )
            )}

          </ScrollView>

        </View>

        {/* DESCRIPTION */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Description
          </Text>

          <TextInput
            placeholder="Describe the issue..."
            value={description}
            onChangeText={
              setDescription
            }

            multiline

            textAlignVertical="top"

            style={[
              styles.input,
              styles.descriptionInput,
            ]}

            placeholderTextColor="#9CA3AF"
          />

        </View>

        {/* IMAGE PICKER */}
        <View style={styles.inputGroup}>

          <Text style={styles.label}>
            Add Photo
          </Text>

          <TouchableOpacity
            onPress={pickImage}
            style={styles.imageButton}
          >

            <Ionicons
              name="image-outline"
              size={20}
              color="#2563EB"
            />

            <Text
              style={
                styles.imageButtonText
              }
            >
              Choose Image
            </Text>

          </TouchableOpacity>

          {image && (

            <Image
              source={{ uri: image }}
              style={
                styles.imagePreview
              }
            />

          )}

        </View>

        {/* SUBMIT BUTTON */}
        <TouchableOpacity
          onPress={submitReport}

          style={
            styles.submitButton
          }

          disabled={loading}
        >

          {loading ? (

            <ActivityIndicator
              color="#FFFFFF"
            />

          ) : (

            <Text
              style={
                styles.submitButtonText
              }
            >
              Submit Report
            </Text>

          )}

        </TouchableOpacity>

      </ScrollView>

    </SafeAreaView>

  );

}