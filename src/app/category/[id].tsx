import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';
import { showAlert } from '@/utils/show-alert';

function addProduct(product: Product) {
  showAlert(product.name, 'Cart is coming soon.');
}

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <ScrollView contentContainerStyle={styles.content}>
          <Text accessibilityRole="header" style={styles.title}>{category.name}</Text>
          <View style={styles.grid}>
            {categoryProducts.map((product) => (
              <View key={product.id} style={styles.cell}>
                <ProductCard product={product} onAdd={addProduct} />
              </View>
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.content}>
          <Text accessibilityRole="header" style={styles.title}>Category not found</Text>
          <Text style={styles.description}>Go back to Home and choose a campus category.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f4eb' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 20, gap: 8 },
  title: { color: '#183b31', fontSize: 30, fontWeight: '800' },
  description: { color: '#435347', fontSize: 16, lineHeight: 24 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 8 },
  cell: { flexBasis: '45%', flexGrow: 1 },
});
