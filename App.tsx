import { NavigationContainer } from "@react-navigation/native"
import { createStackNavigator } from "@react-navigation/stack"
import { StatusBar } from "expo-status-bar"
import NFTScreen from "./app/(screens)/nftscreen"
import WalletScreen from "./app/(screens)/walletscreen"
import TabLayout from "./app/(tabs)/_layout"


const Stack = createStackNavigator()

const colors = {
  primary: "#2ad49b",
  secondary: "#50e786",
  tertiary: "#75fa70",
  quaternary: "#b1fd5e",
  accent: "#edff4b",
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: "white",
          headerTitleStyle: {
            fontWeight: "bold",
          },
        }}
      >
        <Stack.Screen name="MainTabs" component={TabLayout} options={{ headerShown: false }} />
        <Stack.Screen name="Wallet" component={WalletScreen} />
        <Stack.Screen name="NFT" component={NFTScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
