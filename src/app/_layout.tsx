import { useColorScheme } from "react-native";

import { Stack, DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import { AnimatedSplashOverlay } from "@/components/animated-icon";

export const unstable_settings = { initialRouteName: '(tabs)' };

const RootLayout = () => {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="category/[id]"
          options={{
            headerShown: true,
            headerBackButtonDisplayMode: 'minimal',
            headerStyle: { backgroundColor: '#f6f4eb' },
            headerTintColor: '#183b31',
          }}
        />
      </Stack>
    </ThemeProvider>
  );
};

export default RootLayout;
