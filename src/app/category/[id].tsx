import { Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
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
        <FlatList
          data={categoryProducts}
          renderItem={({ item }) => <ProductCard product={item} onAdd={addProduct} />}
          keyExtractor={(item) => item.id}
          numColumns={2}
          style={styles.list}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.content}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text accessibilityRole="header" style={styles.title}>{category.name}</Text>
              <Text style={styles.description}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>Nothing on the shelf yet</Text>
              <Text style={styles.description}>
                {category.name} has no products right now. Check back after the next restock.
              </Text>
            </View>
          }
        />
      ) : (
        <View style={[styles.content, styles.list]}>
          <Text accessibilityRole="header" style={styles.title}>Category not found</Text>
          <Text style={styles.description}>Go back to Home and choose a campus category.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f4eb' },
  list: { width: '100%', maxWidth: 560, alignSelf: 'center' },
  content: { padding: 20, gap: 12 },
  header: { gap: 4 },
  row: { gap: 12 },
  title: { color: '#183b31', fontSize: 30, fontWeight: '800' },
  description: { color: '#435347', fontSize: 16, lineHeight: 24 },
  empty: { backgroundColor: '#ffffff', borderRadius: 16, padding: 20, gap: 6 },
  emptyTitle: { color: '#183b31', fontSize: 18, fontWeight: '700' },
});
