import {
  StyleSheet,
} from "react-native";

export const styles =
  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor: "#FFFFFF",
    },

    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent:
        "space-between",

      paddingHorizontal: 20,
      paddingTop: 10,
      paddingBottom: 15,
    },

    headerTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: "#111827",
    },

    filterRow: {
      flexDirection: "row",
      paddingHorizontal: 15,
      gap: 10,
      marginBottom: 12,
    },

    activeFilter: {
    backgroundColor: "#2563EB",
    },

    filterText: {
    color: "#374151",
    fontWeight: "600",
    fontSize: 12,
    },

    activeFilterText: {
      color: "#FFFFFF",
    },

    map: {
    flex: 1,
    },

    topOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    },

    bottomCard: {
      position: "absolute",
      bottom: 20,
      left: 16,
      right: 16,

      backgroundColor: "#FFFFFF",

      borderRadius: 22,

      padding: 18,

      shadowColor: "#000",
      shadowOpacity: 0.08,
      shadowRadius: 12,
      shadowOffset: {
        width: 0,
        height: 4,
      },

      elevation: 5,
    },

    cardTopRow: {
      flexDirection: "row",
      justifyContent:
        "space-between",

      alignItems: "flex-start",
    },

    issueTitle: {
      fontSize: 16,
      fontWeight: "700",
      color: "#111827",
    },

    issueLocation: {
      marginTop: 5,
      fontSize: 13,
      color: "#6B7280",
    },

    categoryBadge: {
      backgroundColor: "#DBEAFE",
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 10,
    },

    categoryText: {
      color: "#2563EB",
      fontWeight: "600",
      fontSize: 12,
    },

    cardSecondRow: {
      flexDirection: "row",
      justifyContent:
        "space-between",

      alignItems: "center",

      marginTop: 12,
    },

    timeText: {
      color: "#9CA3AF",
      fontSize: 12,
    },

    pendingBadge: {
      backgroundColor: "#FEF3C7",
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 10,
    },

    pendingText: {
      color: "#F59E0B",
      fontWeight: "600",
      fontSize: 12,
    },

    detailsButton: {
      marginTop: 18,
      backgroundColor: "#2563EB",
      paddingVertical: 15,
      borderRadius: 14,
      alignItems: "center",
    },

    detailsButtonText: {
      color: "#FFFFFF",
      fontSize: 15,
      fontWeight: "700",
    },

  filterScroll: {
  paddingHorizontal: 15,
  paddingBottom: 12,
},

filterButton: {
  backgroundColor: "#F3F4F6",

  paddingHorizontal: 16,
  height: 34,

  borderRadius: 20,

  marginRight: 10,

  alignItems: "center",
  justifyContent: "center",
},

  });