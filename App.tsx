import React from "react";
import { StatusBar } from "expo-status-bar";
import {
  useFonts,
  Parkinsans_400Regular,
  Parkinsans_500Medium,
  Parkinsans_600SemiBold,
  Parkinsans_700Bold,
} from "@expo-google-fonts/parkinsans";
import { ThemeProvider, Screen } from "@groooh/react-native-webify";
import { appTheme } from "./src/theme";
import { AppTabs } from "./src/components/AppTabs";

export default function App() {
  const [fontsLoaded] = useFonts({
    Parkinsans: Parkinsans_400Regular,
    Parkinsans_400Regular,
    Parkinsans_500Medium,
    Parkinsans_600SemiBold,
    Parkinsans_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <ThemeProvider theme={appTheme}>
      <Screen>
        <StatusBar style="dark" />
        <AppTabs />
      </Screen>
    </ThemeProvider>
  );
}
