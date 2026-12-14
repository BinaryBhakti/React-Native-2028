import { useColorScheme } from "react-native";

import { Stack, DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { CartProvider } from "@/context/CartContext";

export const unstable_settings = { initialRouteName: '(tabs)' };

const detailScreenOptions = {
  headerShown: true,
  headerBackButtonDisplayMode: 'minimal',
  headerStyle: { backgroundColor: '#f6f4eb' },
  headerTintColor: '#183b31',
} as const;

const RootLayout = () => {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <CartProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="category/[id]" options={detailScreenOptions} />
          <Stack.Screen name="cart" options={{ ...detailScreenOptions, title: 'My Cart' }} />
        </Stack>
      </CartProvider>
    </ThemeProvider>
  );
};

export default RootLayout;
