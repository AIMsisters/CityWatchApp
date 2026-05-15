import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    paddingHorizontal: 20,
  },

  // =========================
  // HEADER
  // =========================

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: 25,
  },

  header: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },

  // =========================
  // PROFILE CARD
  // =========================

  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 5,
    },

    elevation: 4,
  },

  // =========================
  // IMAGE
  // =========================

  imageWrapper: {
    position: "relative",
    marginBottom: 20,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    color: "#FFFFFF",
    fontSize: 38,
    fontWeight: "700",
  },

  avatarImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },

  plusButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#2563EB",
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },

  deleteButton: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#EF4444",
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },

  // =========================
  // NAME
  // =========================

  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  name: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginRight: 10,
  },

  input: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    borderBottomWidth: 1,
    borderBottomColor: "#D1D5DB",
    minWidth: 180,
    textAlign: "center",
    marginRight: 10,
    paddingVertical: 4,
  },

  email: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 15,
  },

  // =========================
  // LOCATION
  // =========================

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },

  location: {
    fontSize: 14,
    color: "#6B7280",
    marginLeft: 5,
  },

  // =========================
  // STATS
  // =========================

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 20,
  },

  statBox: {
    flex: 1,
    alignItems: "center",
  },

  statNumber: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },

  statLabel: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 5,
  },

  // =========================
  // MENU
  // =========================

  menu: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    marginTop: 20,
    paddingVertical: 8,

    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 2,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
    paddingHorizontal: 20,
  },

  menuText: {
    fontSize: 16,
    color: "#111827",
    marginLeft: 15,
    fontWeight: "500",
  },

  // =========================
  // LOGOUT
  // =========================

  logout: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },

  logoutText: {
    fontSize: 16,
    color: "#EF4444",
    marginLeft: 15,
    fontWeight: "600",
  },

});