import React, {
  useState,
} from "react";

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import MapView, {
  Marker,
} from "react-native-maps";

import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";

import { router } from "expo-router";

import { styles } from "../styles/mapStyles";

export default function MapScreen() {

  // =========================
  // REPORTS DATA
  // =========================

  const reports = [

    {
      id: 1,

      title:
        "Water outage in Khomasdal",

      category: "Water",

      status: "Pending",

      time: "2h ago",

      location:
        "Khomasdal, Windhoek",

      latitude: -22.5609,

      longitude: 17.0658,

      color: "red",
    },

    {
      id: 2,

      title: "Power outage",

      category: "Electricity",

      status: "In Progress",

      time: "1h ago",

      location:
        "Klein Windhoek",

      latitude: -22.5500,

      longitude: 17.0900,

      color: "orange",
    },

    {
      id: 3,

      title: "Road damage",

      category: "Roads",

      status: "Resolved",

      time: "5h ago",

      location: "CBD Area",

      latitude: -22.5900,

      longitude: 17.0400,

      color: "green",
    },

    {
      id: 4,

      title:
        "Garbage not collected",

      category: "Waste",

      status: "Pending",

      time: "3h ago",

      location: "Katutura",

      latitude: -22.5700,

      longitude: 17.1100,

      color: "purple",
    },

  ];

  // =========================
  // STATES
  // =========================

  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState("All");

  const [
    selectedReport,
    setSelectedReport,
  ] = useState(reports[0]);

  // =========================
  // FILTER REPORTS
  // =========================

  const filteredReports =

    selectedCategory === "All"

      ? reports

      : reports.filter(
          (report) =>

            report.category ===
            selectedCategory
        );

  // =========================
  // UI
  // =========================

  return (

    <SafeAreaView
      style={styles.container}
    >

      {/* MAP */}
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: -22.5609,
          longitude: 17.0658,
          latitudeDelta: 0.04,
          longitudeDelta: 0.04,
        }}
      >

        {filteredReports.map(
          (report) => (

            <Marker
              key={report.id}

              coordinate={{
                latitude:
                  report.latitude,

                longitude:
                  report.longitude,
              }}

              pinColor={report.color}

              title={report.title}

              description={
                report.location
              }

              onPress={() =>
                setSelectedReport(
                  report
                )
              }
            />

          )
        )}

      </MapView>

      {/* TOP OVERLAY */}
      <View style={styles.topOverlay}>

        {/* HEADER */}
        <View style={styles.header}>

          <TouchableOpacity
            onPress={() =>
              router.back()
            }
          >

            <Ionicons
              name="arrow-back"
              size={24}
              color="#111827"
            />

          </TouchableOpacity>

          <Text
            style={
              styles.headerTitle
            }
          >
            Map
          </Text>

          <View
            style={{ width: 24 }}
          />

        </View>

        {/* FILTERS */}
        <ScrollView
          horizontal

          showsHorizontalScrollIndicator={
            false
          }

          contentContainerStyle={
            styles.filterScroll
          }
        >

          {[
            "All",
            "Water",
            "Electricity",
            "Roads",
            "Waste",
          ].map((item) => (

            <TouchableOpacity
              key={item}

              style={[
                styles.filterButton,

                selectedCategory ===
                  item &&
                  styles.activeFilter,
              ]}

              onPress={() => {

                setSelectedCategory(
                  item
                );

                // RESET CARD
                const firstReport =
                  item === "All"

                    ? reports[0]

                    : reports.find(
                        (report) =>
                          report.category ===
                          item
                      );

                if (firstReport) {

                  setSelectedReport(
                    firstReport
                  );

                }

              }}
            >

              <Text
                style={[
                  styles.filterText,

                  selectedCategory ===
                    item &&
                    styles.activeFilterText,
                ]}
              >
                {item}
              </Text>

            </TouchableOpacity>

          ))}

        </ScrollView>

      </View>

      {/* BOTTOM CARD */}
      <View style={styles.bottomCard}>

        <View
          style={styles.cardTopRow}
        >

          <View>

            <Text
              style={
                styles.issueTitle
              }
            >
              {
                selectedReport.title
              }
            </Text>

            <Text
              style={
                styles.issueLocation
              }
            >
              {
                selectedReport.location
              }
            </Text>

          </View>

          <View
            style={
              styles.categoryBadge
            }
          >

            <Text
              style={
                styles.categoryText
              }
            >
              {
                selectedReport.category
              }
            </Text>

          </View>

        </View>

        <View
          style={
            styles.cardSecondRow
          }
        >

          <Text
            style={styles.timeText}
          >
            {
              selectedReport.time
            }
          </Text>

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
              {
                selectedReport.status
              }
            </Text>

          </View>

        </View>

        <TouchableOpacity
          style={
            styles.detailsButton
          }

          onPress={() =>

  router.push({
    pathname: "/report-details",

    params: {
      title:
        selectedReport.title,

      category:
        selectedReport.category,

      location:
        selectedReport.location,

      status:
        selectedReport.status,

      time:
        selectedReport.time,
    },
  })
}
        >

          <Text
            style={
              styles.detailsButtonText
            }
          >
            View Details
          </Text>

        </TouchableOpacity>

      </View>

    </SafeAreaView>

  );

}