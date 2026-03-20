import { Ionicons } from "@expo/vector-icons"; // Importing professional icons
import { useRouter } from "expo-router";
import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.iconContainer}>
            <Ionicons name="eye" size={72} color="#2563eb" />
          </View>
          <Text style={styles.title}>Retinal-AI</Text>
          <Text style={styles.subtitle}>Disease Prediction Portal</Text>
        </View>

        {/* Information Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="medical" size={24} color="#10b981" />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>Clinical Accuracy</Text>
              <Text style={styles.infoDescription}>
                Powered by a fine-tuned DenseNet169 model for rapid screening.
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons name="scan" size={24} color="#8b5cf6" />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>Multi-Disease Detection</Text>
              <Text style={styles.infoDescription}>
                Identifies Diabetic Retinopathy, Glaucoma, Cataracts, and Normal
                scans.
              </Text>
            </View>
          </View>
        </View>

        {/* Spacer to push button to the bottom area */}
        <View style={{ flex: 1 }} />

        {/* Primary Call to Action */}
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push("/scanner")}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Initialize Scanner</Text>
          <Ionicons name="arrow-forward" size={20} color="white" />
        </TouchableOpacity>

        <Text style={styles.footerText}>
          Secure connection to local FastAPI server
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 30,
  },
  heroSection: {
    alignItems: "center",
    marginBottom: 40,
  },
  iconContainer: {
    width: 120,
    height: 120,
    backgroundColor: "#eff6ff",
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  title: {
    fontSize: 36,
    fontWeight: "900",
    color: "#0f172a",
    letterSpacing: -1,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: "#64748b",
    fontWeight: "500",
  },
  infoCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 4,
  },
  infoDescription: {
    fontSize: 14,
    color: "#64748b",
    lineHeight: 20,
  },
  divider: {
    height: 1,
    backgroundColor: "#e2e8f0",
    marginVertical: 16,
  },
  primaryButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#2563eb",
    paddingVertical: 18,
    borderRadius: 12,
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 16,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  footerText: {
    textAlign: "center",
    color: "#94a3b8",
    fontSize: 12,
    fontWeight: "500",
  },
});
