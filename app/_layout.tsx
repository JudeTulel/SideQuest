// import { ThirdwebProvider } from '@thirdweb-dev/react-native';
import { useFonts } from 'expo-font';
import { Link, SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";
import '../global.css';




export default (function RootLayout() {
  const [fontsLoaded, error] = useFonts({
    "QuickSand-Bold": require("../assets/fonts/Quicksand-Bold.ttf"),
    "QuickSand-Regular": require("../assets/fonts/Quicksand-Regular.ttf"),
    "QuickSand-SemiBold": require("../assets/fonts/Quicksand-SemiBold.ttf"),
    "QuickSand-Light": require("../assets/fonts/Quicksand-Light.ttf"),
    "QuickSand-Medium": require("../assets/fonts/Quicksand-Medium.ttf"),
  });
   useEffect(()=>{
     if(error) throw error;
     if(fontsLoaded) SplashScreen.hideAsync();
   }, [fontsLoaded,error]);
   if(!fontsLoaded) return <Link href={'/'}>TTT </Link>;
   return (
  //  <ThirdwebProvider>
   <Stack screenOptions={{headerShown: false}} />
  //  </ThirdwebProvider>
   );
});