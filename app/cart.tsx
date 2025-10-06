import React, { useContext } from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { CartContext } from '../CartContext';
import { useRouter } from 'expo-router';
import { Link } from 'expo-router';

export default function CartScreen() {
  const { cartItems, removeFromCart, updateQuantity, getTotal } = useContext(CartContext);
  const router = useRouter();

  // Empty Cart
  if (!cartItems.length) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Your cart is empty!</Text>
        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => router.push('/menu')}
        >
          <Text style={styles.continueText}>Continue Shopping</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Link href="/menu" style={styles.cartLink}>Go to Menu</Link>
      <Text style={styles.title}>Cart ({cartItems.length})</Text>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.idMeal}
        contentContainerStyle={{ paddingBottom: 80 }}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            {/* Image */}
            <Image source={{ uri: item.strMealThumb }} style={styles.image} />

            {/* Name */}
            <Text style={styles.name} numberOfLines={1}>{item.strMeal}</Text>

            {/* Quantity */}
            <View style={styles.quantityContainer}>
              <TouchableOpacity onPress={() => updateQuantity(item.idMeal, -1)} style={styles.qtyBtn}>
                <Text style={styles.qtyText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyText}>{item.quantity}</Text>
              <TouchableOpacity onPress={() => updateQuantity(item.idMeal, 1)} style={styles.qtyBtn}>
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>
            </View>

            {/* Price */}
            <Text style={styles.itemPrice}>₹{item.price * item.quantity}</Text>

            {/* Remove Button */}
            <TouchableOpacity onPress={() => removeFromCart(item.idMeal)} style={styles.removeButton}>
              <Text style={styles.removeText}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Total */}
      <Text style={styles.totalText}>Total: ₹{getTotal()}</Text>

      {/* Checkout */}
      <TouchableOpacity
        style={styles.checkoutButton}
        onPress={() => router.push('/checkout')}
      >
        <Text style={styles.checkoutText}>Proceed to Checkout</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1e1e1e', padding: 10 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1e1e1e', padding: 20 },
  emptyText: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  continueButton: { backgroundColor: '#1e90ff', paddingVertical: 12, paddingHorizontal: 25, borderRadius: 25, elevation: 5 },
  continueText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  cartLink: { color: '#ff6347', fontSize: 16, textAlign: 'center', margin: 10, fontWeight: 'bold' },
  title: { color: '#ff6347', fontSize: 26, textAlign: 'center', marginBottom: 10 },
  cartItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2e2e2e', padding: 10, borderRadius: 10, marginBottom: 10 },
  image: { width: 60, height: 60, borderRadius: 8 },
  name: { color: '#fff', fontSize: 14, flex: 1, marginLeft: 10 },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 5 },
  qtyBtn: { backgroundColor: '#1e90ff', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 5 },
  qtyText: { color: '#fff', marginHorizontal: 5, fontSize: 14 },
  itemPrice: { color: '#ff6347', fontSize: 14, fontWeight: 'bold', marginHorizontal: 10 },
  removeButton: { backgroundColor: '#ff6347', padding: 5, borderRadius: 5, marginLeft: 10 },
  removeText: { color: '#fff', fontSize: 12 },
  totalText: { color: '#fff', fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginTop: 15 },
  checkoutButton: { backgroundColor: '#1e90ff', paddingVertical: 15, borderRadius: 10, marginTop: 20 },
  checkoutText: { color: '#fff', fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});
