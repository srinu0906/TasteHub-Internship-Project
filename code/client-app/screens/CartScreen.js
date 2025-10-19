import React, { useEffect, useState, useContext } from "react";
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import axios from "axios";
import { AuthContext } from '../context/AuthContext';
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";


const CartScreen = () => {
  const { user } = useContext(AuthContext);
  const [cart, setCart] = useState(null);
  const [products, setProducts] = useState({});

  const fetchCart = async () => {
    try {
      const res = await axios.get(
        `https://orderonthego-mern-stack-internship.onrender.com/api/cart/getItems?userId=${user._id}`
      );

      setCart(res.data);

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
      // console.error("Failed to fetch cart", err);
      setCart(null);
    }
  };

useFocusEffect(
  useCallback(() => {
    if (user) fetchCart();
  }, [user])
);


  const handleRemove = async (productId) => {
    try {
      await axios.post(
        "https://orderonthego-mern-stack-internship.onrender.com/api/cart/deleteItem",
        { userId: user._id, productId }
      );
      fetchCart();
    } catch (err) {
      console.error("Error removing item:", err);
    }
  };

  const handlePlaceOrder = async () => {
    if (!user) {
      Alert.alert("Login Required", "Please login to place an order");
      return;
    }
    if (!cart || !cart.items || cart.items.length === 0) {
      Alert.alert("Cart is empty!");
      return;
    }

    try {
      const now = new Date();
      const createdAt = `📌 Location: Mobile App 🗓️ ${now.toDateString()} ⏰ ${now.toLocaleTimeString()}`;

      const orderData = {
        userId: user._id,
        items: cart.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
        createdAt,
      };

      await axios.post(
        "https://orderonthego-mern-stack-internship.onrender.com/api/orders/place",
        orderData
      );
      Alert.alert("Success", "Order placed successfully!");
      // Clear cart items after successful order
      if (cart && Array.isArray(cart.items)) {
        for (const item of cart.items) {
          try {
            await axios.post(
              "https://orderonthego-mern-stack-internship.onrender.com/api/cart/deleteItem",
              { userId: user._id, productId: item.productId }
            );
          } catch (e) {
            console.error("Failed to remove cart item:", item.productId, e);
          }
        }
      }

      fetchCart();
    } catch (err) {
      console.error("Failed to place order:", err);
      Alert.alert("Error", "Failed to place order. Please try again.");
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

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Image
          source={require('../assets/taste-hub.png')} // replace with your logo path
          style={styles.headerLogo}
          resizeMode="contain"
        />
        <Text style={styles.headerTitle}>Cart</Text>
        {/* <Text style={styles.headerSubtitle}>Order on the Go</Text> */}
      </View>

      

      {!cart || !cart.items || cart.items.length === 0 ? (
        <Text style={styles.emptyText}>Your cart is empty.</Text>
      ) : (
        <>
          <ScrollView style={styles.cartList}>
            <Text style={styles.title}>Your Cart</Text>
            {cart.items.map((item) => {
              const product = products[item.productId];
              if (!product) return null;

              const subtotal = (
                product.price *
                (1 - product.discount / 100) *
                item.quantity
              ).toFixed(2);

              return (
                <View key={item.productId} style={styles.cartItem}>
                  <Image
                    source={{
                      uri:
                        product.imageUrl ||
                        "https://cdn-icons-png.flaticon.com/512/857/857681.png",
                    }}
                    style={styles.image}
                  />
                  <View style={styles.info}>
                    <Text style={styles.name}>{product.productName}</Text>
                    <Text>Qty: {item.quantity}</Text>
                    <Text>Price: ₹{product.price}</Text>
                    <Text>Discount: {product.discount}%</Text>
                    <Text>Subtotal: ₹{subtotal}</Text>
                    <TouchableOpacity
                      onPress={() => handleRemove(item.productId)}
                      style={styles.removeBtn}
                    >
                      <Text style={styles.removeText}>Remove</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </ScrollView>

          <View style={styles.summary}>
            <Text style={styles.total}>Total: ₹{calculateTotal()}</Text>
            <TouchableOpacity
              style={styles.orderBtn}
              onPress={handlePlaceOrder}
            >
              <Text style={styles.orderText}>Place Order</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

    </View>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
   
  },
  header: {
    position: 'absolute',   // fixed-like behavior
    top: 0,
    left: 0,
    right: 0,
    height: 100,
    padding: 20,
    paddingTop: 40,
    paddingBottom: 10,
    // marginBottom:50,
    backgroundColor: '#fff0f0',
    // alignItems: 'center',
    flexDirection: 'row',     // horizontal layout
    // justifyContent: 'center', // center both logo and text
    borderBottomWidth: 1,
    borderBottomColor: 'red',
    zIndex: 100
  },

  headerLogo: {
    width: 35,
    height: 35,
    marginRight: 10,          // space between logo and text
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#e63946',
    fontFamily: 'Arial',
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginVertical: 15,
    marginTop: 120,
  },
  emptyText: {
    fontWeight: 'bold',
    textAlign: "center",
    fontSize: 22,
    color: "black",
    marginTop: 120,
  },
  cartList: {
    paddingHorizontal: 15,
  },
  cartItem: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "rgba(255, 0, 0, 0.8)",
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    alignItems: "center",
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 10,
    marginRight: 15,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  removeBtn: {
    backgroundColor: "#d90429",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 5,
    alignSelf: "flex-start",
    marginTop: 6,
  },
  removeText: {
    color: "white",
    fontWeight: "500",
  },
  summary: {
    padding: 15,
    borderTopWidth: 1,
    borderColor: "#ccc",
    alignItems: "flex-end",
  },
  total: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
  orderBtn: {
    backgroundColor: "#d90429",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  orderText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
