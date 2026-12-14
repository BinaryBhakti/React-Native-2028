import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useCart } from '@/context/CartContext';

export default function FloatingCartBar() {
  const { totalItems, totalAmount } = useCart();
  const router = useRouter();

  if (totalItems === 0) return null;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push('/cart')}
      style={({ pressed }) => [styles.bar, pressed && styles.pressed]}
    >
      <View>
        <Text style={styles.count}>{totalItems} {totalItems === 1 ? 'item' : 'items'}</Text>
        <Text style={styles.amount}>₹{totalAmount.toFixed(2)}</Text>
      </View>
      <Text style={styles.action}>View Cart ›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    zIndex: 1,
    maxWidth: 528,
    marginHorizontal: 'auto',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#215c48',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 12,
    boxShadow: '0 4px 12px rgba(24, 59, 49, 0.3)',
  },
  pressed: { opacity: 0.85 },
  count: { color: '#e1f0a9', fontSize: 13, fontWeight: '700' },
  amount: { color: '#ffffff', fontSize: 18, fontWeight: '800' },
  action: { color: '#ffffff', fontSize: 16, fontWeight: '800' },
});
