import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import * as Location from 'expo-location';
import axios from 'axios';

const CartScreen = () => {
  const { user } = useAuth();
  const [cart, setCart] = useState(null);
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://orderonthego-mern-stack-internship.onrender.com/api/cart/getItems?userId=${user._id}`
      );

      setCart(res.data);

      // Fetch product details
      const productData = {};
      for (const item of res.data.items) {
        const productRes = await axios.get(
          `https://orderonthego-mern-stack-internship.onrender.com/api/products/fetch?id=${item.productId}`
        );
        if (productRes.data.length > 0) {
          productData[item.productId] = productRes.data[0];
        }
      }
      setProducts(productData);
    } catch (err) {
      console.error('Failed to fetch cart', err);
      setCart(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchCart();
  }, [user]);

  const handleRemove = async (productId) => {
    try {
      await axios.post(
        'https://orderonthego-mern-stack-internship.onrender.com/api/cart/deleteItem',
        {
          userId: user._id,
          productId,
        }
      );
      fetchCart();
    } catch (err) {
      console.error('Error removing item:', err);
      Alert.alert('Error', 'Failed to remove item from cart');
    }
  };

  const handlePlaceOrder = async () => {
    if (!cart || !cart.items || cart.items.length === 0) {
      Alert.alert('Empty Cart', 'Your cart is empty!');
      return;
    }

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Please enable location access to place the order.');
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;
      const now = new Date();
      const createdAt = `📌 latitude: ${latitude} longitude: ${longitude} 🗓️ ${now.toDateString()} ⏰ ${now.toLocaleTimeString()}`;

      const orderData = {
        userId: user._id,
        items: cart.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
        createdAt,
      };

      // Step 1: Place the order
      await axios.post(
        'https://orderonthego-mern-stack-internship.onrender.com/api/orders/place',
        orderData
      );
      Alert.alert('Success', 'Order placed successfully!');

      // Step 2: Delete each item from the cart
      for (const item of cart.items) {
        await axios.post(
          'https://orderonthego-mern-stack-internship.onrender.com/api/cart/deleteItem',
          {
            userId: user._id,
            productId: item.productId,
          }
        );
      }

      // Step 3: Refresh the cart
      fetchCart();
    } catch (err) {
      console.error('Failed to place order:', err);
      Alert.alert('Error', 'Failed to place order');
    }
  };

  const calculateTotal = () => {
    if (!cart || !cart.items) return 0;
    return cart.items
      .reduce((acc, item) => {
        const product = products[item.productId];
        if (!product) return acc;
        const price = product.price;
        const discount = product.discount || 0;
        const discounted = price * (1 - discount / 100);
        return acc + discounted * item.quantity;
      }, 0)
      .toFixed(2);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logoText}>
            <Text style={styles.redText}>TasteHub</Text>
          </Text>
        </View>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logoText}>
          <Text style={styles.redText}>TasteHub</Text>
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Your Cart</Text>

        {!cart || !cart.items || cart.items.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Your cart is empty.</Text>
          </View>
        ) : (
          <>
            <ScrollView style={styles.cartItems}>
              {cart.items.map((item) => {
                const product = products[item.productId];
                if (!product) return null;
                const subtotal = (
                  product.price * (1 - product.discount / 100) * item.quantity
                ).toFixed(2);

                return (
                  <View key={item.productId} style={styles.cartItem}>
                    <Image
                      source={{ uri: product.imageUrl || '/images/default-food.png' }}
                      style={styles.itemImage}
                    />
                    <View style={styles.itemInfo}>
                      <Text style={styles.itemName}>{product.productName}</Text>
                      <Text style={styles.itemQuantity}>Quantity: {item.quantity}</Text>
                      <Text style={styles.itemPrice}>Price: ₹{product.price}</Text>
                      <Text style={styles.itemDiscount}>Discount: {product.discount}%</Text>
                      <Text style={styles.itemSubtotal}>Subtotal: ₹{subtotal}</Text>
                      <TouchableOpacity
                        style={styles.removeButton}
                        onPress={() => handleRemove(item.productId)}
                      >
                        <Text style={styles.removeButtonText}>Remove</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              })}
            </ScrollView>

            <View style={styles.cartSummary}>
              <View style={styles.totalContainer}>
                <Text style={styles.totalLabel}>Total:</Text>
                <Text style={styles.totalPrice}>₹{calculateTotal()}</Text>
              </View>
              <TouchableOpacity style={styles.placeOrderButton} onPress={handlePlaceOrder}>
                <Text style={styles.placeOrderButtonText}>Place Order</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 16,
    paddingTop: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  redText: {
    color: '#e74c3c',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
  },
  cartItems: {
    flex: 1,
  },
  cartItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    padding: 16,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 16,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  itemQuantity: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  itemPrice: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  itemDiscount: {
    fontSize: 14,
    color: '#28a745',
    marginBottom: 2,
  },
  itemSubtotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e74c3c',
    marginBottom: 8,
  },
  removeButton: {
    backgroundColor: '#dc3545',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  cartSummary: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  placeOrderButton: {
    backgroundColor: '#e74c3c',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  placeOrderButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CartScreen;
