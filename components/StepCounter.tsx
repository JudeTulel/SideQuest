
import { Ionicons } from "@expo/vector-icons"
import { useEffect, useState } from "react"
import { Dimensions, StyleSheet, Text, View } from "react-native"
import Svg, { Circle } from "react-native-svg"

const { width } = Dimensions.get("window")

const colors = {
  primary: "#2ad49b",
  secondary: "#50e786",
  tertiary: "#75fa70",
  quaternary: "#b1fd5e",
  accent: "#edff4b",
}

export default function StepCounter() {
  const [steps, setSteps] = useState(8104) // Starting with example number
  const goalSteps = 10000
  const progress = Math.min(steps / goalSteps, 1)

  // Circle properties
  const size = width - 80
  const strokeWidth = 12
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - progress * circumference

  useEffect(() => {
    // Simulate step counting
    const interval = setInterval(() => {
      setSteps((prev) => prev + Math.floor(Math.random() * 5))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Walk</Text>
        <Ionicons name="walk" size={24} color="#666" />
      </View>

      <View style={styles.circularProgress}>
        <Svg width={size} height={size} style={styles.svg}>
          {/* Background circle */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#e0e0e0"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress circle */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#D8E63C"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </Svg>

        <View style={styles.centerContent}>
          <Text style={styles.stepCount}>{steps.toLocaleString()}</Text>
          <Text style={styles.stepLabel}>Steps</Text>
        </View>
      </View>

      <Text style={styles.goalText}>Goal: {goalSteps.toLocaleString()} steps</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    margin: 20,
    padding: 20,
    backgroundColor: "#f5f5f5",
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  circularProgress: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  svg: {
    transform: [{ rotate: "0deg" }],
  },
  centerContent: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  stepCount: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  stepLabel: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
  },
  goalText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
})
