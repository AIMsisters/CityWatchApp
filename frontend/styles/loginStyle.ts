import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

 safeArea: {
  flex: 1,
  backgroundColor: "#FFFFFF",
},

scrollContainer: {
  flexGrow: 1,
  justifyContent: "center",
},

container: {
  paddingHorizontal: 24,
  paddingVertical: 40,
},

  header: {
    marginBottom: 40,
  },

  welcomeRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#111827",
    marginRight: 10,
  },

  waveEmoji: {
    fontSize: 32,
  },

  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    marginTop: 10,
  },

  inputContainer: {
    marginBottom: 24,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 18,
    fontSize: 16,
    backgroundColor: "#F9FAFB",
  },

  passwordWrapper: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 4,
    backgroundColor: "#F9FAFB",

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  passwordInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
  },

  forgotContainer: {
    alignItems: "flex-end",
    marginBottom: 30,
  },

  forgotText: {
    color: "#1E40AF",
    fontWeight: "600",
  },

  loginButton: {
    backgroundColor: "#1E40AF",
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 30,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },

  signupText: {
    color: "#6B7280",
    marginRight: 5,
  },

  signupLink: {
    color: "#1E40AF",
    fontWeight: "bold",
  },

});