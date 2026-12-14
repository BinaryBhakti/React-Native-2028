import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import type { Category } from '@/types/category';

import { supabase } from '../../../utils/supabase';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(supabase !== null);
  const [error, setError] = useState(supabase ? '' : 'Supabase is not configured. Check your .env file.');
  const router = useRouter();

  useEffect(() => {
    if (!supabase) return;
    let active = true;

    supabase
      .from('category')
      .select('id,name,image')
      .order('id')
      .then(({ data, error: requestError }) => {
        if (!active) return;
        if (requestError) setError(requestError.message);
        else setCategories(data.map((row) => ({ ...row, id: String(row.id) })));
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  function openCategory(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.hero}>
          <Text style={styles.brand}>CampusStore</Text>
          <Text accessibilityRole="header" style={styles.tagline}>
            Ready for your next class?
          </Text>
          <View style={styles.locationRow}>
            <Text style={styles.locationLabel}>Campus</Text>
            <Text style={styles.location}>Main Campus, Bengaluru</Text>
          </View>
        </View>

        <View style={styles.body}>
          <Text style={styles.label}>Search campus essentials</Text>
          <View style={styles.searchRow}>
            <TextInput
              accessibilityLabel="Search campus essentials"
              placeholder="Try notebooks or snacks"
              placeholderTextColor="#596652"
              style={styles.input}
              returnKeyType="done"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                onPress={() => setSearchQuery('')}
                style={styles.clear}
              >
                <Text style={styles.clearLabel}>Clear</Text>
              </Pressable>
            )}
          </View>
          {searchQuery.trim().length > 0 && (
            <Text style={styles.description}>Searching for: {searchQuery.trim()}</Text>
          )}

          <View style={styles.categorySection}>
            <Text accessibilityRole="header" style={styles.heading}>Shop by Category</Text>
            <Text style={styles.description}>
              Find stationery for lectures, snacks for study breaks, and essentials for your room.
            </Text>
            {loading && <Text style={styles.description}>Loading categories…</Text>}
            {error !== '' && (
              <Text accessibilityRole="alert" style={styles.error}>Could not load categories. {error}</Text>
            )}
            {!loading && error === '' && categories.length === 0 && (
              <Text style={styles.description}>No categories yet. Check back after the next restock.</Text>
            )}
            <View style={styles.grid}>
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} onPress={openCategory} />
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f4eb' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 20, paddingBottom: 32 },
  hero: { backgroundColor: '#183b31', borderRadius: 24, padding: 24, gap: 16 },
  brand: { color: '#e1f0a9', fontSize: 17, fontWeight: '700' },
  tagline: { color: '#ffffff', fontSize: 40, fontWeight: '800' },
  locationRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  locationLabel: {
    backgroundColor: '#e1f0a9',
    color: '#183b31',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    fontSize: 13,
    fontWeight: '700',
  },
  location: { color: '#ffffff', fontSize: 14, flexShrink: 1 },
  body: { paddingTop: 24, gap: 8 },
  label: { color: '#183b31', fontSize: 15, fontWeight: '700' },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  clear: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 12 },
  clearLabel: { color: '#183b31', fontWeight: '700' },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 52,
    borderWidth: 1,
    borderColor: '#87917e',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#ffffff',
    color: '#183b31',
    fontSize: 16,
  },
  categorySection: { marginTop: 24, paddingTop: 20, borderTopWidth: 1, borderTopColor: '#b9c1ae', gap: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 8 },
  heading: { color: '#183b31', fontSize: 25, fontWeight: '800' },
  description: { color: '#435347', fontSize: 16, lineHeight: 24 },
  error: { color: '#9b2c1f', fontSize: 16, lineHeight: 24 },
});
