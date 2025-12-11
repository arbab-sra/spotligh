import { Stack,  } from "expo-router";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css"
export default function RootLayout() {
  return (
    <SafeAreaView style={{ flex: 1 , backgroundColor: "black",}}>
      <StatusBar barStyle="light-content" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="detail/:id"   />
      </Stack>
    </SafeAreaView>
  );
}
