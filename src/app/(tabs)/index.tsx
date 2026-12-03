import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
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
          <TextInput
            accessibilityLabel="Search campus essentials"
            placeholder="Try notebooks or snacks"
            placeholderTextColor="#596652"
            style={styles.input}
            returnKeyType="done"
          />

          <View style={styles.categorySection}>
            <Text accessibilityRole="header" style={styles.heading}>Shop by Category</Text>
            <Text style={styles.description}>
              Find stationery for lectures, snacks for study breaks, and essentials for your room.
            </Text>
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
  input: {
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
  heading: { color: '#183b31', fontSize: 25, fontWeight: '800' },
  description: { color: '#435347', fontSize: 16, lineHeight: 24 },
});
