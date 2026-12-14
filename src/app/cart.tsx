import { useRouter } from 'expo-router';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCart } from '@/context/CartContext';

export default function CartScreen() {
  const { cartItems, totalItems, totalAmount } = useCart();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      {cartItems.length === 0 ? (
        <View style={[styles.column, styles.content]}>
          <Text accessibilityRole="header" style={styles.title}>Your cart is empty</Text>
          <Text style={styles.description}>Add a few campus essentials to get started.</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.dismissTo('/')}
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          >
            <Text style={styles.buttonLabel}>Start Shopping</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.product.id}
            style={styles.column}
            contentContainerStyle={styles.content}
            ListHeaderComponent={
              <View>
                <Text accessibilityRole="header" style={styles.title}>Your Cart</Text>
                <Text style={styles.description}>
                  {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
                </Text>
              </View>
            }
            renderItem={({ item: { product, count } }) => (
              <View style={styles.row}>
                <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
                <View style={styles.details}>
                  <Text style={styles.name}>{product.name}</Text>
                  <Text style={styles.small}>{product.quantity}</Text>
                  <Text style={styles.small}>₹{product.price} × {count}</Text>
                </View>
                <Text style={styles.name}>₹{(product.price * count).toFixed(2)}</Text>
              </View>
            )}
          />
          <View style={[styles.column, styles.footer]}>
            <Text style={styles.totalLabel}>Cart Total</Text>
            <Text style={styles.total}>₹{totalAmount.toFixed(2)}</Text>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f4eb' },
  column: { width: '100%', maxWidth: 560, alignSelf: 'center' },
  content: { padding: 20, gap: 12 },
  title: { color: '#183b31', fontSize: 30, fontWeight: '800' },
  description: { color: '#435347', fontSize: 16, lineHeight: 24 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    backgroundColor: '#ffffff',
    borderRadius: 16,
  },
  image: { width: 72, height: 72, borderRadius: 12, backgroundColor: '#dce7c8' },
  details: { flex: 1, minWidth: 0, gap: 2 },
  name: { color: '#183b31', fontSize: 16, fontWeight: '700' },
  small: { color: '#435347', fontSize: 13 },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#b9c1ae',
  },
  totalLabel: { color: '#183b31', fontSize: 17, fontWeight: '700' },
  total: { color: '#183b31', fontSize: 24, fontWeight: '800' },
  button: {
    backgroundColor: '#183b31',
    borderRadius: 10,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: { opacity: 0.75 },
  buttonLabel: { color: '#ffffff', fontSize: 16, fontWeight: '800' },
});
