import {
  StyleSheet,
} from "react-native";

export const styles =
  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor: "#F5F7FB",
    },

    scrollContent: {
      padding: 20,
      paddingBottom: 120,
    },

    headerRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent:
        "space-between",

      marginBottom: 25,
    },

    backButton: {
      width: 42,
      height: 42,

      borderRadius: 12,

      backgroundColor: "#FFFFFF",

      alignItems: "center",
      justifyContent: "center",

      shadowColor: "#000",
      shadowOpacity: 0.06,
      shadowRadius: 8,
      shadowOffset: {
        width: 0,
        height: 4,
      },

      elevation: 3,
    },

    headerTitle: {
      fontSize: 22,
      fontWeight: "700",
      color: "#111827",
    },

    headerSpacer: {
      width: 42,
    },

    topCard: {
      backgroundColor: "#2563EB",
      borderRadius: 24,
      padding: 22,
      marginBottom: 24,
      shadowColor: "#2563EB",
      shadowOpacity: 0.18,
      shadowRadius: 12,
      shadowOffset: {
        width: 0,
        height: 6,
      },

      elevation: 6,
    },

    topCardTitle: {
      fontSize: 22,
      fontWeight: "700",
      color: "#FFFFFF",
      marginBottom: 8,
    },

    topCardText: {
      fontSize: 14,
      lineHeight: 22,
      color: "#DBEAFE",
    },

    formCard: {
      backgroundColor: "#FFFFFF",
      borderRadius: 24,
      padding: 20,
      shadowColor: "#000",
      shadowOpacity: 0.05,
      shadowRadius: 10,
      shadowOffset: {
        width: 0,
        height: 4,
      },

      elevation: 3,
    },

    label: {
      fontSize: 14,
      fontWeight: "600",
      color: "#374151",

      marginBottom: 10,
      marginTop: 18,
    },

    input: {
      backgroundColor: "#F9FAFB",
      borderWidth: 1,
      borderColor: "#E5E7EB",
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingVertical: 15,
      fontSize: 15,
      color: "#111827",
    },

    descriptionInput: {
      minHeight: 120,
      textAlignVertical: "top",
    },

    categoryContainer: {
      flexDirection: "row",
      flexWrap: "wrap",

      marginTop: 5,
    },

    categoryButton: {
      backgroundColor: "#EFF6FF",
      borderWidth: 1,
      borderColor: "#BFDBFE",
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 999,
      marginRight: 10,
      marginBottom: 12,
    },

    activeCategory: {
      backgroundColor: "#2563EB",
      borderColor: "#2563EB",
    },

    categoryText: {
      color: "#2563EB",
      fontWeight: "600",
      fontSize: 13,
    },

    activeCategoryText: {
      color: "#FFFFFF",
    },

    imageButton: {
      backgroundColor: "#EEF2FF",
      borderWidth: 1,
      borderColor: "#C7D2FE",
      borderStyle: "dashed",
      borderRadius: 18,
      paddingVertical: 18,
      alignItems: "center",
      justifyContent: "center",
      marginTop: 10,
    },

    imageButtonText: {
      color: "#2563EB",
      fontSize: 15,
      fontWeight: "700",
    },

    imagePreview: {
      width: "100%",
      height: 220,
      borderRadius: 20,
      marginTop: 16,
    },

    locationBox: {
      flexDirection: "row",
      alignItems: "center",

      backgroundColor: "#F9FAFB",

      borderRadius: 16,

      padding: 15,

      marginTop: 16,
    },

    locationText: {
      marginLeft: 10,

      fontSize: 14,
      color: "#4B5563",

      flex: 1,
    },

    submitButton: {
      backgroundColor: "#2563EB",

      borderRadius: 18,

      paddingVertical: 18,

      alignItems: "center",

      marginTop: 30,

      shadowColor: "#2563EB",
      shadowOpacity: 0.18,
      shadowRadius: 10,
      shadowOffset: {
        width: 0,
        height: 5,
      },

      elevation: 5,
    },

    submitButtonDisabled: {
      opacity: 0.7,
    },

    submitButtonText: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "700",
    },

header: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",

  paddingHorizontal: 20,
  paddingTop: 10,
  paddingBottom: 15,

  backgroundColor: "#F5F7FB",
},

topTitle: {
  fontSize: 22,
  fontWeight: "700",
  color: "#FFFFFF",

  marginBottom: 8,
},

topSubtitle: {
  fontSize: 14,
  lineHeight: 22,
  color: "#DBEAFE",
},

inputGroup: {
  marginBottom: 20,
},

  });