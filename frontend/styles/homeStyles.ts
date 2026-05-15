import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
  },

  logoText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#032B5B",
  },

  greetingContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },

  greeting: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },

  subGreeting: {
    marginTop: 5,
    color: "#6B7280",
    fontSize: 14,
  },

  searchContainer: {
    marginTop: 20,
    marginHorizontal: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  searchInput: {
    marginLeft: 10,
    flex: 1,
    color: "#111827",
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 22,
  },

  card: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },

  iconCircleRed: {
    width: 45,
    height: 45,
    borderRadius: 50,
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
  },

  iconCircleBlue: {
    width: 45,
    height: 45,
    borderRadius: 50,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
  },

  iconCircleYellow: {
    width: 45,
    height: 45,
    borderRadius: 50,
    backgroundColor: "#FEF3C7",
    justifyContent: "center",
    alignItems: "center",
  },

  iconCircleGray: {
    width: 45,
    height: 45,
    borderRadius: 50,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
  },

  cardNumber: {
    marginTop: 15,
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },

  cardLabel: {
    marginTop: 5,
    color: "#6B7280",
    fontSize: 13,
  },

  sectionHeader: {
    marginTop: 10,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },

  seeAll: {
    color: "#2563EB",
    fontWeight: "600",
  },

  reportCard: {
    marginTop: 15,
    marginHorizontal: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  reportLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  smallBlueCircle: {
    width: 42,
    height: 42,
    borderRadius: 50,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  reportTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },

  reportLocation: {
    color: "#6B7280",
    fontSize: 13,
    marginTop: 3,
  },

  reportTime: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 3,
  },

  pendingBadge: {
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  pendingText: {
    color: "#D97706",
    fontWeight: "600",
    fontSize: 12,
  },

  floatingButton: {
    position: "absolute",
    bottom: 70,
    alignSelf: "center",
    width: 65,
    height: 65,
    borderRadius: 50,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  bottomNav: {
  flexDirection: "row",
  justifyContent: "space-around",
  alignItems: "center",
  backgroundColor: "#FFFFFF",
  height: 85,
  borderTopWidth: 1,
  borderTopColor: "#E5E7EB",
  overflow: "visible",
},

  navItem: {
    alignItems: "center",
  },

  navItemMiddle: {
  width: 68,
  height: 68,
  borderRadius: 999,
  backgroundColor: "#2563EB",
  justifyContent: "center",
  alignItems: "center",
  marginTop: -35,
  borderWidth: 5,
  borderColor: "#FFFFFF",
  shadowColor: "#000",
  shadowOpacity: 0.15,
  shadowRadius: 10,
  shadowOffset: {
    width: 0,
    height: 5,
  },

  elevation: 10,

  zIndex: 999,
},

  navText: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 4,
  },

  activeNavText: {
    fontSize: 12,
    color: "#2563EB",
    marginTop: 4,
    fontWeight: "600",
  },

  drawerOverlay: {

  flex: 1,

  backgroundColor: "rgba(0,0,0,0.3)",

  flexDirection: "row",

},

drawerContainer: {

  width: "75%",

  backgroundColor: "#FFFFFF",

  paddingTop: 60,

  paddingHorizontal: 20,

  borderTopRightRadius: 25,

  borderBottomRightRadius: 25,

},

closeDrawer: {

  alignSelf: "flex-end",

  marginBottom: 20,

},

drawerHeader: {

  alignItems: "center",

  marginBottom: 30,

},

avatarCircle: {

  width: 80,

  height: 80,

  borderRadius: 40,

  backgroundColor: "#2563EB",

  justifyContent: "center",

  alignItems: "center",

  marginBottom: 12,

},

avatarText: {

  color: "#FFFFFF",

  fontSize: 32,

  fontWeight: "700",

},

drawerName: {

  fontSize: 22,

  fontWeight: "700",

  color: "#032B5B",

},

drawerEmail: {

  fontSize: 14,

  color: "#6B7280",

  marginTop: 5,

},

drawerItem: {

  flexDirection: "row",

  alignItems: "center",

  paddingVertical: 16,

  borderBottomWidth: 1,

  borderBottomColor: "#F3F4F6",

},

drawerText: {

  fontSize: 16,

  marginLeft: 15,

  color: "#032B5B",

  fontWeight: "600",

},

logoutDrawer: {

  flexDirection: "row",

  alignItems: "center",

  marginTop: 30,

  paddingVertical: 16,

},

logoutDrawerText: {

  fontSize: 16,

  marginLeft: 15,

  color: "#EF4444",

  fontWeight: "700",

},

greetingText: {
  fontSize: 28,
  fontWeight: "700",
  color: "#032B5B",
},

logoutButton: {
  marginTop: 30,
  backgroundColor: "#EF4444",
  paddingVertical: 14,
  borderRadius: 14,
  alignItems: "center",
  marginHorizontal: 20,
},

logoutText: {
  color: "#FFFFFF",
  fontSize: 16,
  fontWeight: "700",
},

reportButton: {
  backgroundColor: "#2563EB",

  paddingVertical: 14,
  paddingHorizontal: 20,

  borderRadius: 14,

  alignItems: "center",
  justifyContent: "center",

  marginTop: 20,
},

reportButtonText: {
  color: "#FFFFFF",

  fontSize: 16,
  fontWeight: "700",
},

});

