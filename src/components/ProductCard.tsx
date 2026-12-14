import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { useCart } from '@/context/CartContext';
import type { Product } from '@/types/product';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, decrementQuantity, getProductCount } = useCart();
  const count = getProductCount(product.id);

  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.body}>
        <Text numberOfLines={2} style={styles.name}>{product.name}</Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <Text style={styles.price}>₹{product.price}</Text>
        {count === 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            onPress={() => addToCart(product)}
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          >
            <Text style={styles.buttonLabel}>ADD</Text>
          </Pressable>
        ) : (
          <View style={styles.stepper}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Remove one ${product.name}`}
              onPress={() => decrementQuantity(product.id)}
              style={({ pressed }) => [styles.step, pressed && styles.pressed]}
            >
              <Text style={styles.stepLabel}>−</Text>
            </Pressable>
            <Text accessibilityLabel={`${count} in cart`} style={styles.buttonLabel}>{count}</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Add one more ${product.name}`}
              onPress={() => addToCart(product)}
              style={({ pressed }) => [styles.step, pressed && styles.pressed]}
            >
              <Text style={styles.stepLabel}>+</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minWidth: 0, backgroundColor: '#ffffff', borderRadius: 16, overflow: 'hidden' },
  image: { width: '100%', aspectRatio: 1.35, backgroundColor: '#dce7c8' },
  body: { padding: 12, gap: 6, flex: 1 },
  name: { color: '#183b31', fontSize: 16, fontWeight: '700' },
  quantity: { color: '#435347', fontSize: 13, flexGrow: 1 },
  price: { color: '#183b31', fontSize: 17, fontWeight: '800' },
  button: { backgroundColor: '#183b31', borderRadius: 10, minHeight: 44, justifyContent: 'center', alignItems: 'center' },
  stepper: { backgroundColor: '#215c48', borderRadius: 10, minHeight: 44, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  step: { width: 44, minHeight: 44, justifyContent: 'center', alignItems: 'center' },
  stepLabel: { color: '#ffffff', fontSize: 20, fontWeight: '800' },
  pressed: { opacity: 0.75 },
  buttonLabel: { color: '#ffffff', fontSize: 14, fontWeight: '800' },
});
