"use client"

import { Ionicons } from "@expo/vector-icons"
import { useNavigation } from "@react-navigation/native"
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"

import { SafeAreaView } from "react-native-safe-area-context"
import StepCounter from "../../components/StepCounter"

const colors = {
  primary: "#2ad49b",
  secondary: "#50e786",
  tertiary: "#75fa70",
  quaternary: "#b1fd5e",
  accent: "#edff4b",
}

export default function HomeScreen() {
  const navigation = useNavigation()

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
        >
      <View style={styles.header}>
        <Text style={styles.title}>Adventure Awaits</Text>
        <Text style={styles.subtitle}>Explore the world around you</Text>
      </View>

      <StepCounter />

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={() => navigation.navigate("Explore" as never)}
        >
          <Ionicons name="compass" size={24} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.secondary }]}
          onPress={() => {
            /* Launch Eye functionality */
          }}
        >
          <Ionicons name="eye" size={24} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.tertiary }]}
          onPress={() => navigation.navigate("CreateQuest" as never)}
        >
          <Ionicons name="add-circle" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <View style={styles.recentActivity}>
        <Text style={styles.sectionTitle}>Recent Discoveries</Text>
        <View style={styles.discoveryItem}>
          <Ionicons name="location" size={20} color={colors.primary} />
          <Text style={styles.discoveryText}>Hidden Park - 2 hours ago</Text>
        </View>
        <View style={styles.discoveryItem}>
          <Ionicons name="star" size={20} color={colors.accent} />
          <Text style={styles.discoveryText}>Quest Completed - 1 day ago</Text>
        </View>
      </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
    paddingHorizontal: 15,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    borderRadius: 12,
    gap: 10,
    width: 100,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  recentActivity: {
    margin: 20,
    padding: 20,
    backgroundColor: "white",
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  discoveryItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    gap: 10,
  },
  discoveryText: {
    fontSize: 14,
    color: "#666",
  },
})
