import { Dimensions, StyleSheet, Text, View } from "react-native"

const { width } = Dimensions.get("window")

const colors = {
  primary: "#2ad49b",
  secondary: "#50e786",
  tertiary: "#75fa70",
  quaternary: "#b1fd5e",
  accent: "#edff4b",
}

export default function StepsGraph() {
  const weeklySteps = [
    { day: "Mon", steps: 8500 },
    { day: "Tue", steps: 12000 },
    { day: "Wed", steps: 6800 },
    { day: "Thu", steps: 15200 },
    { day: "Fri", steps: 9800 },
    { day: "Sat", steps: 11500 },
    { day: "Sun", steps: 7200 },
  ]

  const maxSteps = Math.max(...weeklySteps.map((d) => d.steps))

  return (
    <View style={styles.graphContainer}>
      <Text style={styles.graphTitle}>Daily Steps This Week</Text>
      <View style={styles.graph}>
        {weeklySteps.map((data, index) => (
          <View key={index} style={styles.barContainer}>
            <View style={styles.barWrapper}>
              <View
                style={[
                  styles.bar,
                  {
                    height: (data.steps / maxSteps) * 120,
                    backgroundColor: data.steps >= 10000 ? colors.primary : colors.quaternary,
                  },
                ]}
              />
            </View>
            <Text style={styles.dayLabel}>{data.day}</Text>
            <Text style={styles.stepsLabel}>{(data.steps / 1000).toFixed(1)}k</Text>
          </View>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  graphContainer: {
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
  graphTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
  },
  graph: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 160,
  },
  barContainer: {
    alignItems: "center",
    flex: 1,
  },
  barWrapper: {
    height: 120,
    justifyContent: "flex-end",
    marginBottom: 10,
  },
  bar: {
    width: 20,
    borderRadius: 10,
  },
  dayLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 2,
  },
  stepsLabel: {
    fontSize: 10,
    color: "#999",
  },
})
