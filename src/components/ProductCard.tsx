import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.body}>
        <Text numberOfLines={2} style={styles.name}>{product.name}</Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}
          onPress={() => onAdd(product)}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonLabel}>ADD</Text>
        </Pressable>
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
  pressed: { opacity: 0.75 },
  buttonLabel: { color: '#ffffff', fontSize: 14, fontWeight: '800' },
});
