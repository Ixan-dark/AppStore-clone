import { Stack, } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";


export default function RootLayout() {
  


  return (
    <SafeAreaProvider>
      
      <Stack screenOptions={{headerShown:false}}>

        <Stack.Screen name="(tabs)" />  
         <Stack.Screen
          name="screens/AppDetails"
          options={{
            headerShown: false,
            contentStyle: { backgroundColor: "white" },
            animation: "slide_from_right",
            headerTransparent: true,
          }}
        />

      </Stack>
    </SafeAreaProvider>
  )
}
