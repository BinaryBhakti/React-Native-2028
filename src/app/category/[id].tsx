import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <View style={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          {category?.name ?? 'Category not found'}
        </Text>
        <Text style={styles.description}>
          {category ? 'Products are coming next.' : 'Go back to Home and choose a campus category.'}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f4eb' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 20, gap: 8 },
  title: { color: '#183b31', fontSize: 30, fontWeight: '800' },
  description: { color: '#435347', fontSize: 16, lineHeight: 24 },
});
