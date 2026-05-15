import React, {
  useEffect,
  useState,
} from "react";

import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
  TextInput,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import {
  Ionicons,
} from "@expo/vector-icons";

import AsyncStorage from "@react-native-async-storage/async-storage";

import * as ImagePicker from "expo-image-picker";

import * as Location from "expo-location";

import { router } from "expo-router";

import { styles } from "../styles/profileStyles";

export default function ProfileScreen() {

  const [user, setUser] =
    useState<any>(null);

  const [name, setName] =
    useState("");

  const [editing, setEditing] =
    useState(false);

  const [image, setImage] =
    useState<string | null>(null);

  const [location, setLocation] =
    useState("Detecting location...");

  const [stats, setStats] =
    useState({
      reports: 0,
      resolved: 0,
      inProgress: 0,
    });

  const API_URL =
    "http://192.168.178.199:5000";

  const fetchStats = async (
    email: string
  ) => {

    try {

      const response =
        await fetch(
          `${API_URL}/api/stats/${email}`
        );

      const data =
        await response.json();

      setStats(data);

    } catch (error) {

      console.log(
        "Stats Error:",
        error
      );

    }

  };

  const getUserLocation =
    async () => {

      try {

        const { status } =
          await Location.requestForegroundPermissionsAsync();

        if (
          status !== "granted"
        ) {

          setLocation(
            "Location permission denied"
          );

          return;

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

        const address =
          await Location.reverseGeocodeAsync({
            latitude,
            longitude,
          });

        if (address.length > 0) {

          const city =
            address[0].city;

          const region =
            address[0].region;

          const fullLocation =
            `${city}, ${region}`;

          setLocation(
            fullLocation
          );

          await AsyncStorage.setItem(
            "userLocation",
            fullLocation
          );

        }

      } catch (error) {

        console.log(
          "Location Error:",
          error
        );

      }

    };

  const loadUser = async () => {

    try {

      const userData =
        await AsyncStorage.getItem(
          "user"
        );

      const savedImage =
        await AsyncStorage.getItem(
          "profileImage"
        );

      const savedLocation =
        await AsyncStorage.getItem(
          "userLocation"
        );

      // USER
      if (userData) {

        const parsedUser =
          JSON.parse(userData);

        setUser(parsedUser);

        setName(parsedUser.name);

        fetchStats(
          parsedUser.email
        );

      }

      // IMAGE
      if (savedImage) {

        setImage(savedImage);

      }

      // LOCATION
      if (savedLocation) {

        setLocation(savedLocation);

      } else {

        getUserLocation();

      }

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    loadUser();

  }, []);

  const pickImage = async () => {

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

        aspect: [1, 1],

        quality: 1,

      });

    if (!result.canceled) {

      const uri =
        result.assets[0].uri;

      setImage(uri);

      await AsyncStorage.setItem(
        "profileImage",
        uri
      );

      Alert.alert(
        "Success",
        "Profile photo updated"
      );

    }

  };

  const removeImage =
    async () => {

      setImage(null);

      await AsyncStorage.removeItem(
        "profileImage"
      );

      Alert.alert(
        "Removed",
        "Profile photo removed"
      );

    };

  const saveProfile =
    async () => {

      try {

        const response =
          await fetch(
            `${API_URL}/api/update-profile`,
            {
              method: "PUT",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                email:
                  user?.email,
                name,
              }),
            }
          );

        const data =
          await response.json();

        if (!response.ok) {

          return Alert.alert(
            "Error",
            data.message
          );

        }

        const updatedUser = {
          ...user,
          name,
        };

        setUser(updatedUser);

        await AsyncStorage.setItem(
          "user",
          JSON.stringify(updatedUser)
        );

        setEditing(false);

        Alert.alert(
          "Success",
          "Profile updated"
        );

      } catch (error) {

        console.log(error);

        Alert.alert(
          "Error",
          "Something went wrong"
        );

      }

    };

  const handleLogout =
    async () => {

      await AsyncStorage.removeItem(
        "user"
      );

      router.replace("/login");

    };


  return (

    <SafeAreaView
      style={styles.container}
    >

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >

        {/* HEADER */}
        <View style={styles.headerRow}>

          <TouchableOpacity
            onPress={() =>
              router.back()
            }
          >

            <Ionicons
              name="arrow-back"
              size={28}
              color="#032B5B"
            />

          </TouchableOpacity>

          <Text style={styles.header}>
            Profile
          </Text>

          <View style={{ width: 28 }} />

        </View>

        {/* PROFILE CARD */}
        <View style={styles.profileCard}>

          {/* PROFILE IMAGE */}
          <View style={styles.imageWrapper}>

            <TouchableOpacity
              onPress={pickImage}
            >

              {image ? (

                <Image
                  source={{
                    uri: image,
                  }}
                  style={
                    styles.avatarImage
                  }
                />

              ) : (

                <View
                  style={
                    styles.avatar
                  }
                >

                  <Text
                    style={
                      styles.avatarText
                    }
                  >

                    {user?.name?.charAt(
                      0
                    ) || "U"}

                  </Text>

                </View>

              )}

            </TouchableOpacity>

            {/* CAMERA BUTTON */}
            <TouchableOpacity
              style={
                styles.plusButton
              }
              onPress={pickImage}
            >

              <Ionicons
                name="camera"
                size={16}
                color="#fff"
              />

            </TouchableOpacity>

            {/* DELETE BUTTON */}
            {image && (

              <TouchableOpacity
                style={
                  styles.deleteButton
                }
                onPress={
                  removeImage
                }
              >

                <Ionicons
                  name="trash-outline"
                  size={15}
                  color="#fff"
                />

              </TouchableOpacity>

            )}

          </View>

          {/* NAME */}
          <View style={styles.nameRow}>

            {editing ? (

              <TextInput
                value={name}
                onChangeText={setName}
                style={styles.input}
                autoFocus
              />

            ) : (

              <Text style={styles.name}>
                {name}
              </Text>

            )}

            <TouchableOpacity
              onPress={() =>
                editing
                  ? saveProfile()
                  : setEditing(true)
              }
            >

              <Ionicons
                name={
                  editing
                    ? "checkmark"
                    : "create-outline"
                }
                size={22}
                color="#2563EB"
              />

            </TouchableOpacity>

          </View>

          {/* EMAIL */}
          <Text style={styles.email}>
            {user?.email}
          </Text>

          {/* LOCATION */}
          <View style={styles.locationRow}>

            <Ionicons
              name="location"
              size={16}
              color="#6B7280"
            />

            <Text style={styles.location}>
              {location}
            </Text>

          </View>

          {/* STATS */}
          <View style={styles.statsRow}>

            <View style={styles.statBox}>

              <Text style={styles.statNumber}>
                {stats.reports}
              </Text>

              <Text style={styles.statLabel}>
                Reports
              </Text>

            </View>

            <View style={styles.statBox}>

              <Text style={styles.statNumber}>
                {stats.resolved}
              </Text>

              <Text style={styles.statLabel}>
                Resolved
              </Text>

            </View>

            <View style={styles.statBox}>

              <Text style={styles.statNumber}>
                {stats.inProgress}
              </Text>

              <Text style={styles.statLabel}>
                Pending
              </Text>

            </View>

          </View>

        </View>

        {/* MENU */}
        <View style={styles.menu}>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() =>
              router.push("/reports")
            }
          >

            <Ionicons
              name="document-text-outline"
              size={22}
              color="#032B5B"
            />

            <Text style={styles.menuText}>
              My Reports
            </Text>

          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() =>
              router.push("/updates")
            }
          >
            
            <Ionicons
              name="refresh-outline"
              size={22}
              color="#032B5B"
            />

            <Text style={styles.menuText}>
              My Updates
            </Text>

          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() =>
              router.push("/help")
            }
          >
            
            <Ionicons
             name="help-circle-outline"
             size={22} 
             color="#032B5B" />

            <Text style={styles.menuText}>
              Help Center
            </Text>

          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() =>
              router.push("/about")
            }
          >
            
            <Ionicons 
            name="information-circle-outline" 
            size={22}
            color="#032B5B" />

            <Text style={styles.menuText}>
              About CityWatch
            </Text>

          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() =>
              router.push("/settings")
            }
          >

            <Ionicons
              name="settings-outline"
              size={22}
              color="#032B5B"
            />

            <Text style={styles.menuText}>
              Settings
            </Text>

          </TouchableOpacity>

          <TouchableOpacity
            style={styles.logout}
            onPress={handleLogout}
          >

            <Ionicons
              name="log-out-outline"
              size={22}
              color="#EF4444"
            />

            <Text style={styles.logoutText}>
              Logout
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </SafeAreaView>

  );

}