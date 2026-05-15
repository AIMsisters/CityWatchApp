import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
    backgroundColor: "#FFFFFF",
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#032B5B",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    marginBottom: 30,
    lineHeight: 24,
  },

  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
    fontSize: 16,
    backgroundColor: "#F9FAFB",
    color: "#111827",
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 14,
    paddingHorizontal: 16,
    marginBottom: 18,
    backgroundColor: "#F9FAFB",
  },

  passwordInput: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 16,
    color: "#111827",
  },

  instructionsContainer: {
    marginBottom: 25,
    backgroundColor: "#F3F4F6",
    padding: 16,
    borderRadius: 14,
  },

  instructionsTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 10,
    color: "#032B5B",
  },

  rule: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 6,
  },

  validRule: {
    color: "#16A34A",
    fontWeight: "600",
  },

  button: {
    backgroundColor: "#032B5B",
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  closeButton: {
  alignSelf: "flex-end",
  marginBottom: 20,
},

});