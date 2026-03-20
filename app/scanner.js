import { Ionicons } from "@expo/vector-icons"; // Importing professional icons
import axios from "axios";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function ScannerScreen() {
  const [imageUri, setImageUri] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [prediction, setPrediction] = useState(null);

  // REPLACE THIS with your actual computer's IP address and your FastAPI port
  const BACKEND_URL = "http://192.168.1.5:8000/predict";

  const pickImage = async () => {
    setPrediction(null);

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const analyzeImage = async () => {
    if (!imageUri) return;

    setIsAnalyzing(true);
    setPrediction(null);

    const formData = new FormData();
    const filename = imageUri.split("/").pop();
    const match = /\.(\w+)$/.exec(filename);
    const type = match ? `image/${match[1]}` : `image`;

    formData.append("file", {
      uri: imageUri,
      name: filename,
      type: type,
    });

    try {
      const response = await axios.post(BACKEND_URL, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setPrediction(response.data);
    } catch (error) {
      console.error("API Error:", error);
      Alert.alert(
        "Analysis Failed",
        "Could not connect to the backend. Is your FastAPI server running on your local IP?",
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Web-App Style Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Ionicons name="scan-circle" size={32} color="#2563eb" />
          <Text style={styles.headerTitle}>Retinal-AI</Text>
        </View>
        {/* A nod to the theme toggle from your web app */}
        <TouchableOpacity style={styles.themeToggle}>
          <Ionicons name="moon" size={22} color="#64748b" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Main Scanner Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Diagnostic Scanner</Text>
          <Text style={styles.cardSubtitle}>
            Upload a retinal image for DenseNet169 analysis.
          </Text>

          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.imagePreview} />
          ) : (
            <TouchableOpacity style={styles.placeholderBox} onPress={pickImage}>
              <Ionicons name="cloud-upload-outline" size={48} color="#94a3b8" />
              <Text style={styles.placeholderText}>Tap to select scan</Text>
              <Text style={styles.placeholderSubText}>JPG, PNG supported</Text>
            </TouchableOpacity>
          )}

          {/* Action Buttons */}
          <View style={styles.actionContainer}>
            {imageUri && (
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={pickImage}
              >
                <Ionicons name="refresh-outline" size={20} color="#475569" />
                <Text style={styles.secondaryButtonText}>Reselect</Text>
              </TouchableOpacity>
            )}

            {imageUri && !isAnalyzing && !prediction && (
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={analyzeImage}
              >
                <Ionicons name="analytics" size={20} color="white" />
                <Text style={styles.primaryButtonText}>Run Analysis</Text>
              </TouchableOpacity>
            )}
          </View>

          {isAnalyzing && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#2563eb" />
              <Text style={styles.loadingText}>Processing via AI Model...</Text>
            </View>
          )}
        </View>

        {/* Results Card */}
        {prediction && (
          <View style={[styles.card, styles.resultsCard]}>
            <View style={styles.resultsHeader}>
              <Ionicons name="checkmark-circle" size={28} color="#10b981" />
              <Text style={styles.resultTitle}>Analysis Complete</Text>
            </View>

            <View style={styles.primaryDiagnosisBox}>
              <Text style={styles.diagnosisLabel}>Primary Diagnosis</Text>
              <Text style={styles.resultText}>{prediction.disease}</Text>
              <Text style={styles.confidenceText}>
                Confidence Score:{" "}
                <Text style={styles.confidenceHighlight}>
                  {(prediction.confidence * 100).toFixed(1)}%
                </Text>
              </Text>
            </View>

            {/* Breakdown Progress Bars */}
            {prediction.breakdown && (
              <View style={styles.breakdownContainer}>
                <Text style={styles.breakdownTitle}>Detailed Probability</Text>

                {prediction.breakdown.map((item, index) => {
                  const condition = item[0];
                  const percent = (item[1] * 100).toFixed(1);
                  // Highlight the highest probability bar with the accent color
                  const isPrimary = index === 0;

                  return (
                    <View key={index} style={styles.breakdownRow}>
                      <View style={styles.breakdownTextRow}>
                        <Text
                          style={[
                            styles.breakdownCondition,
                            isPrimary && styles.primaryConditionText,
                          ]}
                        >
                          {condition}
                        </Text>
                        <Text
                          style={[
                            styles.breakdownPercent,
                            isPrimary && styles.primaryPercentText,
                          ]}
                        >
                          {percent}%
                        </Text>
                      </View>
                      <View style={styles.barBackground}>
                        <View
                          style={[
                            styles.barFill,
                            {
                              width: `${percent}%`,
                              backgroundColor: isPrimary
                                ? "#2563eb"
                                : "#cbd5e1",
                            },
                          ]}
                        />
                      </View>
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#0f172a",
    letterSpacing: -0.5,
  },
  themeToggle: {
    padding: 8,
    backgroundColor: "#f1f5f9",
    borderRadius: 20,
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 50,
  },
  card: {
    width: "90%",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 20,
  },
  placeholderBox: {
    width: "100%",
    height: 250,
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#e2e8f0",
    borderStyle: "dashed",
    marginBottom: 20,
  },
  placeholderText: {
    color: "#475569",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 12,
  },
  placeholderSubText: {
    color: "#94a3b8",
    fontSize: 12,
    marginTop: 4,
  },
  imagePreview: {
    width: "100%",
    height: 300,
    borderRadius: 12,
    marginBottom: 20,
  },
  actionContainer: {
    flexDirection: "row",
    gap: 12,
  },
  secondaryButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#f1f5f9",
    paddingVertical: 14,
    borderRadius: 10,
  },
  secondaryButtonText: {
    color: "#475569",
    fontSize: 15,
    fontWeight: "bold",
  },
  primaryButton: {
    flex: 2,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 10,
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  primaryButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  loadingContainer: {
    marginTop: 20,
    alignItems: "center",
    paddingVertical: 20,
  },
  loadingText: {
    marginTop: 12,
    color: "#475569",
    fontSize: 15,
    fontWeight: "500",
  },
  resultsCard: {
    borderColor: "#10b981",
    borderWidth: 1,
    backgroundColor: "#f8fafc",
  },
  resultsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#064e3b",
  },
  primaryDiagnosisBox: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#10b981",
    marginBottom: 20,
  },
  diagnosisLabel: {
    fontSize: 12,
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  resultText: {
    fontSize: 24,
    color: "#0f172a",
    fontWeight: "900",
  },
  confidenceText: {
    fontSize: 14,
    color: "#475569",
    marginTop: 8,
  },
  confidenceHighlight: {
    color: "#10b981",
    fontWeight: "bold",
  },
  breakdownContainer: {
    width: "100%",
  },
  breakdownTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#475569",
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  breakdownRow: {
    marginBottom: 14,
  },
  breakdownTextRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  breakdownCondition: {
    fontSize: 14,
    color: "#475569",
    fontWeight: "500",
  },
  primaryConditionText: {
    color: "#0f172a",
    fontWeight: "bold",
  },
  breakdownPercent: {
    fontSize: 14,
    color: "#64748b",
  },
  primaryPercentText: {
    color: "#2563eb",
    fontWeight: "bold",
  },
  barBackground: {
    height: 6,
    backgroundColor: "#e2e8f0",
    borderRadius: 3,
    width: "100%",
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 3,
  },
});
