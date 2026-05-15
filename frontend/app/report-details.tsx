import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import { SafeAreaView }
from "react-native-safe-area-context";

import { Ionicons }
from "@expo/vector-icons";

import {
  router,
  useLocalSearchParams,
} from "expo-router";

export default function ReportDetailsScreen() {

  const {
    title,
    category,
    location,
    status,
    time,
  } = useLocalSearchParams();

  return (

    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#fff",
        padding: 20,
      }}
    >

      {/* HEADER */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 30,
        }}
      >

        <TouchableOpacity
          onPress={() =>
            router.back()
          }
        >

          <Ionicons
            name="arrow-back"
            size={24}
            color="#111"
          />

        </TouchableOpacity>

        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            marginLeft: 15,
          }}
        >
          Report Details
        </Text>

      </View>

      {/* STATUS */}
      <View
        style={{
          backgroundColor: "#FEF3C7",
          alignSelf: "flex-start",
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 10,
          marginBottom: 20,
        }}
      >

        <Text
          style={{
            color: "#F59E0B",
            fontWeight: "600",
          }}
        >
          {status}
        </Text>

      </View>

      {/* TITLE */}
      <Text
        style={{
          fontSize: 24,
          fontWeight: "700",
          color: "#111827",
        }}
      >
        {title}
      </Text>

      {/* INFO */}
      <View
        style={{
          marginTop: 30,
          gap: 20,
        }}
      >

        <View>

          <Text
            style={{
              color: "#6B7280",
              marginBottom: 6,
            }}
          >
            Category
          </Text>

          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
            }}
          >
            {category}
          </Text>

        </View>

        <View>

          <Text
            style={{
              color: "#6B7280",
              marginBottom: 6,
            }}
          >
            Location
          </Text>

          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
            }}
          >
            {location}
          </Text>

        </View>

        <View>

          <Text
            style={{
              color: "#6B7280",
              marginBottom: 6,
            }}
          >
            Reported
          </Text>

          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
            }}
          >
            {time}
          </Text>

        </View>

      </View>

    </SafeAreaView>

  );

}