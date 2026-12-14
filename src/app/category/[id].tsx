import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import FloatingCartBar from '@/components/FloatingCartBar';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';

import { supabase } from '../../../utils/supabase';

type Result = {
  id: string;
  category: Category | null;
  products: Product[];
  error: string;
};

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { totalItems } = useCart();
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    let active = true;

    async function load(): Promise<Omit<Result, 'id'>> {
      const failed = (error: string) => ({ category: null, products: [], error });
      if (!supabase) return failed('Supabase is not configured. Check your .env file.');
      // Category IDs are numbers, so any other text cannot match one.
      if (!/^\d+$/.test(id)) return failed('');

      const [categoryResult, productResult] = await Promise.all([
        supabase.from('category').select('id,name,image').eq('id', id).maybeSingle(),
        supabase
          .from('products')
          .select('id,name,image,category_id,quantity,price')
          .eq('category_id', id)
          .order('id'),
      ]);
      if (categoryResult.error) return failed(categoryResult.error.message);
      if (productResult.error) return failed(productResult.error.message);

      const row = categoryResult.data;
      return {
        category: row && { ...row, id: String(row.id) },
        products: productResult.data.map((item) => ({
          ...item,
          id: String(item.id),
          category_id: String(item.category_id),
          price: Number(item.price),
        })),
        error: '',
      };
    }

    load().then((loaded) => {
      if (active) setResult({ id, ...loaded });
    });

    return () => {
      active = false;
    };
  }, [id]);

  // A result for a previous ID counts as still loading, so stale products never show.
  const current = result?.id === id ? result : null;
  const category = current?.category;
  const products = current?.products ?? [];
  // null is a layout-only cell that keeps the last card of an odd grid at half width.
  const gridItems: (Product | null)[] = products.length % 2 === 0 ? products : [...products, null];

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <View style={styles.body}>
        {!current ? (
          <View style={[styles.content, styles.list]}>
            <Text style={styles.description}>Loading products…</Text>
          </View>
        ) : current.error !== '' ? (
          <View style={[styles.content, styles.list]}>
            <Text accessibilityRole="header" style={styles.title}>Could not load this category</Text>
            <Text accessibilityRole="alert" style={styles.description}>{current.error}</Text>
          </View>
        ) : category ? (
          <FlatList
            data={gridItems}
            renderItem={({ item }) =>
              item ? <ProductCard product={item} /> : <View style={styles.emptyCell} />
            }
            keyExtractor={(item) => item?.id ?? 'empty-cell'}
            numColumns={2}
            style={styles.list}
            columnWrapperStyle={styles.row}
            contentContainerStyle={[styles.content, totalItems > 0 && styles.contentWithCartBar]}
            ListHeaderComponent={
              <View style={styles.header}>
                <Text accessibilityRole="header" style={styles.title}>{category.name}</Text>
                <Text style={styles.description}>
                  {products.length} {products.length === 1 ? 'item' : 'items'}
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
        <FloatingCartBar />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f4eb' },
  body: { flex: 1 },
  list: { width: '100%', maxWidth: 560, alignSelf: 'center' },
  content: { padding: 20, gap: 12 },
  contentWithCartBar: { paddingBottom: 104 }, // keeps the last row above the cart bar
  header: { gap: 4 },
  row: { gap: 12 },
  emptyCell: { flex: 1, minWidth: 0 },
  title: { color: '#183b31', fontSize: 30, fontWeight: '800' },
  description: { color: '#435347', fontSize: 16, lineHeight: 24 },
  empty: { backgroundColor: '#ffffff', borderRadius: 16, padding: 20, gap: 6 },
  emptyTitle: { color: '#183b31', fontSize: 18, fontWeight: '700' },
});
