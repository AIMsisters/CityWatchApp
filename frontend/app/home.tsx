import React, {
  useEffect,
  useState,
} from "react";

import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Modal,
} from "react-native";

import { SafeAreaView }
from "react-native-safe-area-context";

import {
  Ionicons,
  MaterialIcons,
  FontAwesome5,
} from "@expo/vector-icons";

import AsyncStorage
from "@react-native-async-storage/async-storage";

import { router }
from "expo-router";

import { styles }
from "../styles/homeStyles";

export default function HomeScreen() {

  // =========================
  // STATES
  // =========================

  const [menuVisible, setMenuVisible] =
    useState(false);

  const [user, setUser] =
    useState<any>(null);

  const [stats, setStats] =
    useState({

      reports: 0,
      resolved: 0,
      inProgress: 0,

    });

  // =========================
  // API URL
  // =========================

  const API_URL =
    "http://192.168.178.199:5000";

  // =========================
  // LOAD USER + STATS
  // =========================

  useEffect(() => {

    const loadUserAndStats =
      async () => {

        try {

          const userData =
            await AsyncStorage.getItem(
              "user"
            );

          if (userData) {

            const parsedUser =
              JSON.parse(userData);

            setUser(parsedUser);

            // =====================
            // FETCH STATS
            // =====================

            const response =
              await fetch(
                `${API_URL}/api/stats/${parsedUser.email}`
              );

            const data =
              await response.json();

            setStats(data);

          }

        } catch (error) {

          console.log(error);

        }

      };

    loadUserAndStats();

  }, []);

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = async () => {

    await AsyncStorage.removeItem(
      "user"
    );

    router.replace("/login");

  };

  return (

    <SafeAreaView style={styles.safeArea}>

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >

        {/* HEADER */}
        <View style={styles.header}>

          <TouchableOpacity
            onPress={() =>
              setMenuVisible(true)
            }
          >

            <Ionicons
              name="menu"
              size={28}
              color="#032B5B"
            />

          </TouchableOpacity>

          <Text style={styles.logoText}>
            CityWatch
          </Text>

          <TouchableOpacity>

            <Ionicons
              name="notifications-outline"
              size={26}
              color="#032B5B"
            />

          </TouchableOpacity>

        </View>

        {/* GREETING */}
        <View
          style={
            styles.greetingContainer
          }
        >

          <Text
            style={
              styles.greetingText
            }
          >

            Good evening,
            {" "}
            {user?.name || "User"} 👋

          </Text>

          <Text
            style={
              styles.subGreeting
            }
          >

            Let's make our city better today.

          </Text>

        </View>

        {/* SEARCH */}
        <View
          style={
            styles.searchContainer
          }
        >

          <Ionicons
            name="search"
            size={20}
            color="#9CA3AF"
          />

          <TextInput
            placeholder="Search issues..."
            placeholderTextColor="#9CA3AF"
            style={
              styles.searchInput
            }
          />

        </View>

        {/* STATS */}
        <View style={styles.statsGrid}>

          {/* ACTIVE */}
          <View style={styles.card}>

            <View
              style={
                styles.iconCircleRed
              }
            >

              <Ionicons
                name="alert-circle"
                size={22}
                color="#EF4444"
              />

            </View>

            <Text
              style={
                styles.cardNumber
              }
            >
              {stats.inProgress}
            </Text>

            <Text
              style={
                styles.cardLabel
              }
            >
              Active Issues
            </Text>

          </View>

          {/* TOTAL REPORTS */}
          <View style={styles.card}>

            <View
              style={
                styles.iconCircleBlue
              }
            >

              <Ionicons
                name="document-text"
                size={20}
                color="#2563EB"
              />

            </View>

            <Text
              style={
                styles.cardNumber
              }
            >
              {stats.reports}
            </Text>

            <Text
              style={
                styles.cardLabel
              }
            >
              Total Reports
            </Text>

          </View>

          {/* RESOLVED */}
          <View style={styles.card}>

            <View
              style={
                styles.iconCircleYellow
              }
            >

              <Ionicons
                name="checkmark-circle"
                size={20}
                color="#10B981"
              />

            </View>

            <Text
              style={
                styles.cardNumber
              }
            >
              {stats.resolved}
            </Text>

            <Text
              style={
                styles.cardLabel
              }
            >
              Resolved
            </Text>

          </View>

          {/* ROADS */}
          <View style={styles.card}>

            <View
              style={
                styles.iconCircleGray
              }
            >

              <MaterialIcons
                name="add-road"
                size={20}
                color="#6B7280"
              />

            </View>

            <Text
              style={
                styles.cardNumber
              }
            >
              53
            </Text>

            <Text
              style={
                styles.cardLabel
              }
            >
              Road Issues
            </Text>

          </View>

        </View>

        {/* RECENT REPORTS */}
        <View
          style={
            styles.sectionHeader
          }
        >

          <Text
            style={
              styles.sectionTitle
            }
          >
            Recent Reports
          </Text>

          <TouchableOpacity>

            <Text
              style={styles.seeAll}
            >
              See all
            </Text>

          </TouchableOpacity>

        </View>

        {/* REPORT CARD */}
        <View
          style={styles.reportCard}
        >

          <View
            style={styles.reportLeft}
          >

            <View
              style={
                styles.smallBlueCircle
              }
            >

              <Ionicons
                name="water"
                size={18}
                color="#2563EB"
              />

            </View>

            <View>

              <Text
                style={
                  styles.reportTitle
                }
              >
                Water outage in Khomasdal
              </Text>

              <Text
                style={
                  styles.reportLocation
                }
              >
                Khomasdal, Windhoek
              </Text>

              <Text
                style={
                  styles.reportTime
                }
              >
                2h ago
              </Text>

            </View>

          </View>

          <View
            style={
              styles.pendingBadge
            }
          >

            <Text
              style={
                styles.pendingText
              }
            >
              Pending
            </Text>

          </View>

        </View>

      </ScrollView>

      {/* SIDEBAR MENU */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="slide"
      >

        <View
          style={
            styles.drawerOverlay
          }
        >

          <View
            style={
              styles.drawerContainer
            }
          >

            <TouchableOpacity
              style={
                styles.closeDrawer
              }
              onPress={() =>
                setMenuVisible(false)
              }
            >

              <Ionicons
                name="close"
                size={28}
                color="#032B5B"
              />

            </TouchableOpacity>

            {/* USER */}
            <View
              style={
                styles.drawerHeader
              }
            >

              <View
                style={
                  styles.avatarCircle
                }
              >

                <Text
                  style={
                    styles.avatarText
                  }
                >

                  {user?.name?.charAt(
                    0
                  )}

                </Text>

              </View>

              <Text
                style={
                  styles.drawerName
                }
              >

                {user?.name}

              </Text>

              <Text
                style={
                  styles.drawerEmail
                }
              >

                {user?.email}

              </Text>

            </View>

            {/* PROFILE */}
            <TouchableOpacity
              style={
                styles.drawerItem
              }
              onPress={() => {

                setMenuVisible(false);

                router.push(
                  "/profile"
                );

              }}
            >

              <Ionicons
                name="person-outline"
                size={22}
                color="#032B5B"
              />

              <Text
                style={
                  styles.drawerText
                }
              >
                Profile
              </Text>

            </TouchableOpacity>

            {/* LOGOUT */}
            <TouchableOpacity
              style={
                styles.logoutDrawer
              }
              onPress={
                handleLogout
              }
            >

              <Ionicons
                name="log-out-outline"
                size={22}
                color="#EF4444"
              />

              <Text
                style={
                  styles.logoutDrawerText
                }
              >
                Logout
              </Text>

            </TouchableOpacity>

          </View>

        </View>

      </Modal>

      {/* BOTTOM NAV */}
      <View style={styles.bottomNav}>

        {/* HOME */}
        <TouchableOpacity
          style={styles.navItem}
        >

          <Ionicons
            name="home"
            size={24}
            color="#2563EB"
          />

          <Text
            style={
              styles.activeNavText
            }
          >
            Home
          </Text>

        </TouchableOpacity>

        {/* MAP */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() =>
            router.push("/map")
          }
        >

          <Ionicons
            name="map"
            size={22}
            color="#6B7280"
          />

          <Text style={styles.navText}>
            Map
          </Text>

        </TouchableOpacity>

        {/* CREATE */}
        <TouchableOpacity
          style={styles.navItemMiddle}
          onPress={() =>
            router.push(
              "/create-report"
            )
          }
        >

          <Ionicons
            name="add"
            size={38}
            color="#FFFFFF"
          />

        </TouchableOpacity>

        {/* ALERTS */}
        <TouchableOpacity
          style={styles.navItem}
        >

          <Ionicons
            name="notifications"
            size={22}
            color="#6B7280"
          />

          <Text style={styles.navText}>
            Alerts
          </Text>

        </TouchableOpacity>

        {/* PROFILE */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() =>
            router.push("/profile")
          }
        >

          <FontAwesome5
            name="user-alt"
            size={18}
            color="#6B7280"
          />

          <Text style={styles.navText}>
            Profile
          </Text>

        </TouchableOpacity>

      </View>

    </SafeAreaView>

  );

}