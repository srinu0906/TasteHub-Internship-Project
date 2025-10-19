import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const ProductDetailScreen = ({ route, navigation }) => {
  const { productId } = route.params;
  const { user } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`https://orderonthego-mern-stack-internship.onrender.com/api/products/fetch?id=${productId}`);
        setProduct(res.data[0]);
      } catch (err) {
        console.error('Failed to fetch product', err);
        Alert.alert('Error', 'Failed to load product details');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  const handleAddToCart = async () => {
    try {
      if (!user) {
        Alert.alert('Login Required', 'Please login to add items to cart', [
          { text: 'OK', onPress: () => navigation.navigate('Login') }
        ]);
        return;
      }

      await axios.post('https://orderonthego-mern-stack-internship.onrender.com/api/cart/addItem', {
        userId: user._id,
        productId: product._id,
        quantity
      });
      Alert.alert('Success', `Added ${quantity} item(s) to cart`);
    } catch (err) {
      console.error('Error adding item:', err);
      Alert.alert('Error', 'Cart items can only contain items from same restaurant');
    }
  };

  const handleOrderNow = async () => {
    if (!user) {
      Alert.alert('Login Required', 'Please login to place an order', [
        { text: 'OK', onPress: () => navigation.navigate('Login') }
      ]);
      return;
    }

    if (!product) return;

    try {
      // For React Native, we'll use a simplified approach without geolocation for now
      const now = new Date();
      const createdAt = `📌 Location: Mobile App 🗓️ ${now.toDateString()} ⏰ ${now.toLocaleTimeString()}`;

      const orderPayload = {
        userId: user._id,
        items: [
          {
            productId: product._id,
            quantity: quantity
          }
        ],
        createdAt
      };

      const res = await axios.post('https://orderonthego-mern-stack-internship.onrender.com/api/orders/place', orderPayload);
      Alert.alert('Success', 'Order placed successfully!');
    } catch (err) {
      console.error('Order failed:', err);
      Alert.alert('Error', 'Failed to place order. Please try again.');
    }
  };

  const getFinalPrice = () => {
    if (!product) return 0;
    const discounted = product.price * (1 - product.discount / 100);
    return (discounted * quantity).toFixed(2);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>➜</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            Back
          </Text>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#e63946" />
          <Text style={styles.loadingText}>Loading product details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>➜</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            Back
          </Text>
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Product not found</Text>
          <TouchableOpacity
            style={styles.goBackButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>➜</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          Back
        </Text>
      </View>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.productDetailContainer}>
          <View style={styles.productImageContainer}>
            <Image source={{ uri: product.imageUrl }} style={styles.productImage} />
          </View>

          <View style={styles.productInfo}>
            <Text style={styles.productName}>{product.productName}</Text>
            <Text style={styles.productDescription}>{product.description}</Text>

            <View style={styles.priceContainer}>
              <Text style={styles.price}>₹{product.price}</Text>
              <Text style={styles.discount}>({product.discount}% off)</Text>
            </View>

            {/* Quantity control */}
            <View style={styles.quantityControl}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity((prev) => Math.max(1, prev - 1))}
              >
                <Text style={styles.quantityButtonText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity((prev) => prev + 1)}
              >
                <Text style={styles.quantityButtonText}>+</Text>
              </TouchableOpacity>
            </View>

            {/* Dynamic total price */}
            <Text style={styles.total}>Total: ₹{getFinalPrice()}</Text>

            {/* Action buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
                <Text style={styles.buttonText}>Add to Cart</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.orderNowButton} onPress={handleOrderNow}>
                <Text style={styles.buttonText}>Order Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffdfd',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff0f0',
    borderBottomWidth: 1,
    borderBottomColor: '#e63946',
  },
  backButton: {
    fontSize: 20,
    // backgroundColor:'#e63946',
    // color: 'white',
    color: '#e63946',
    fontWeight: 'bold',
    marginRight: 15,
    // padding:5,
    // borderWidth:1,
    // borderRadius:20
    transform: [{ rotate: '180deg' }]
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#e63946',
    fontFamily: 'Arial',
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666666',
    fontFamily: 'Arial',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#666666',
    marginBottom: 20,
    fontFamily: 'Arial',
  },
  goBackButton: {
    backgroundColor: '#e63946',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
  productDetailContainer: {
    margin: 20,
    padding: 20,
    backgroundColor: '#fff0f0',
    borderRadius: 12,
    shadowColor: '#e63946',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    borderColor:'#e63946',
    borderWidth:1,
  },
  productImageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  productImage: {
    width: 300,
    height: 200,
    borderRadius: 12,
    borderWidth: 3,
    borderColor: '#e63946',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#b30000',
    marginBottom: 10,
    fontFamily: 'Arial',
  },
  productDescription: {
    fontSize: 16,
    color: '#333333',
    marginBottom: 15,
    lineHeight: 22,
    fontFamily: 'Arial',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#d1001c',
    fontFamily: 'Arial',
  },
  discount: {
    fontSize: 14,
    color: '#888888',
    marginLeft: 5,
    fontFamily: 'Arial',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  quantityButton: {
    backgroundColor: '#e63946',
    width: 40,
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
  quantityText: {
    fontSize: 18,
    minWidth: 30,
    textAlign: 'center',
    marginHorizontal: 15,
    fontFamily: 'Arial',
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#b30000',
    textAlign: 'center',
    marginVertical: 15,
    fontFamily: 'Arial',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 10,
  },
  addToCartButton: {
    flex: 1,
    backgroundColor: '#e63946',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 6,
    alignItems: 'center',
  },
  orderNowButton: {
    flex: 1,
    backgroundColor: '#e63946',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
});

export default ProductDetailScreen;

