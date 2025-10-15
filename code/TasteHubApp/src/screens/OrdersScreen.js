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
import axios from 'axios';

const OrdersScreen = () => {
  const { user } = useAuth();
  const [liveOrders, setLiveOrders] = useState([]);
  const [historyOrders, setHistoryOrders] = useState([]);
  const [productCache, setProductCache] = useState({});
  const [ratings, setRatings] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchProductDetails = async (productId) => {
    if (productCache[productId]) return productCache[productId];
    try {
      const res = await axios.get(
        `https://orderonthego-mern-stack-internship.onrender.com/api/products/fetch?id=${productId}`
      );
      if (res.data.length > 0) {
        const product = res.data[0];
        setProductCache((prev) => ({ ...prev, [productId]: product }));
        return product;
      }
    } catch (err) {
      console.error('Error fetching product info:', err);
    }
    return null;
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://orderonthego-mern-stack-internship.onrender.com/api/orders/history?userId=${user._id}`
      );
      const allOrders = res.data;

      const live = allOrders.filter((o) => o.status.toLowerCase() !== 'delivered');
      const history = allOrders.filter((o) => o.status.toLowerCase() === 'delivered');

      setLiveOrders(live);
      setHistoryOrders(history);

      // Pre-fetch all product details
      const uniqueIds = [
        ...new Set(allOrders.flatMap((order) => order.items.map((i) => i.productId))),
      ];
      await Promise.all(uniqueIds.map((id) => fetchProductDetails(id)));
    } catch (err) {
      console.error('Failed to fetch orders', err);
      Alert.alert('Error', 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchOrders();
  }, [user]);

  const handleCancelOrder = async (orderId) => {
    try {
      await axios.post(
        `https://orderonthego-mern-stack-internship.onrender.com/api/orders/delete?orderId=${orderId}`
      );
      Alert.alert('Success', 'Order cancelled.');
      fetchOrders();
    } catch (err) {
      console.error('Error cancelling order:', err);
      Alert.alert('Error', 'Failed to cancel order');
    }
  };

  const renderItems = (items) =>
    items.map((item) => {
      const product = productCache[item.productId];
      return (
        <View key={item.productId} style={styles.orderItem}>
          <Image
            source={{
              uri: product?.imageUrl || '/images/default-food.png',
            }}
            style={styles.orderItemImage}
          />
          <Text style={styles.orderItemText}>
            {product?.productName || item.productId} × {item.quantity}
          </Text>
        </View>
      );
    });

  const handleRatingSubmit = async (restaurantId) => {
    const rating = ratings[restaurantId];

    if (!rating || isNaN(rating)) {
      Alert.alert('Invalid Rating', 'Please select a valid rating.');
      return;
    }

    try {
      await axios.post(
        `https://orderonthego-mern-stack-internship.onrender.com/api/restaurants/rating?restaurantId=${restaurantId}&rating=${rating}`
      );
      Alert.alert('Success', 'Rating submitted successfully!');
    } catch (err) {
      console.error('Failed to submit rating:', err);
      Alert.alert('Error', 'Failed to submit rating.');
    }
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
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logoText}>
          <Text style={styles.redText}>TasteHub</Text>
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>📦 Live Orders</Text>
          <TouchableOpacity style={styles.refreshButton} onPress={fetchOrders}>
            <Text style={styles.refreshButtonText}>🔄 Refresh Orders</Text>
          </TouchableOpacity>
        </View>

        {liveOrders.length === 0 ? (
          <Text style={styles.emptyText}>No ongoing orders.</Text>
        ) : (
          <View style={styles.ordersList}>
            {liveOrders.map((order) => (
              <View key={order._id} style={styles.orderCard}>
                <Text style={styles.orderId}>
                  <Text style={styles.bold}>Order ID:</Text> {order._id}
                </Text>
                <Text style={styles.orderStatus}>
                  <Text style={styles.bold}>Status:</Text>{' '}
                  <Text style={styles.statusText}>{order.status}</Text>
                </Text>
                <Text style={styles.bold}>Items:</Text>
                <View style={styles.itemsList}>{renderItems(order.items)}</View>
                <Text style={styles.totalPrice}>
                  <Text style={styles.bold}>Total Price:</Text> ₹{order.totalPrice}
                </Text>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => handleCancelOrder(order._id)}
                >
                  <Text style={styles.cancelButtonText}>Cancel Order</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        <Text style={styles.sectionTitle}>📜 Order History</Text>
        {historyOrders.map((order) => (
          <View key={order._id} style={styles.orderCard}>
            <Text style={styles.orderId}>
              <Text style={styles.bold}>Order ID:</Text> {order._id}
            </Text>
            <Text style={styles.orderStatus}>
              <Text style={styles.bold}>Status:</Text>{' '}
              <Text style={styles.statusText}>{order.status}</Text>
            </Text>
            <Text style={styles.bold}>Items:</Text>
            <View style={styles.itemsList}>{renderItems(order.items)}</View>
            <Text style={styles.totalPrice}>
              <Text style={styles.bold}>Total Price:</Text> ₹{order.totalPrice}
            </Text>
            <Text style={styles.createdAt}>
              <Text style={styles.bold}>{order.createdAt}</Text>
            </Text>

            <View style={styles.ratingContainer}>
              <Text style={styles.ratingLabel}>Rate this order:</Text>
              <View style={styles.ratingSelector}>
                {[1, 2, 3, 4, 5].map((num) => (
                  <TouchableOpacity
                    key={num}
                    style={[
                      styles.ratingButton,
                      ratings[order.restaurantId] === num && styles.ratingButtonSelected,
                    ]}
                    onPress={() =>
                      setRatings((prev) => ({
                        ...prev,
                        [order.restaurantId]: num,
                      }))
                    }
                  >
                    <Text
                      style={[
                        styles.ratingButtonText,
                        ratings[order.restaurantId] === num && styles.ratingButtonTextSelected,
                      ]}
                    >
                      {num}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity
                style={styles.submitRatingButton}
                onPress={() => handleRatingSubmit(order.restaurantId)}
              >
                <Text style={styles.submitRatingButtonText}>Submit Rating</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  refreshButton: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  refreshButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginVertical: 20,
  },
  ordersList: {
    marginBottom: 24,
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderId: {
    fontSize: 14,
    marginBottom: 8,
    color: '#333',
  },
  orderStatus: {
    fontSize: 14,
    marginBottom: 8,
    color: '#333',
  },
  statusText: {
    color: '#e74c3c',
    fontWeight: 'bold',
  },
  bold: {
    fontWeight: 'bold',
  },
  itemsList: {
    marginVertical: 8,
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  orderItemImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  orderItemText: {
    fontSize: 14,
    color: '#666',
  },
  totalPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e74c3c',
    marginVertical: 8,
  },
  createdAt: {
    fontSize: 12,
    color: '#666',
    marginBottom: 12,
  },
  cancelButton: {
    backgroundColor: '#dc3545',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  ratingContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  ratingLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  ratingSelector: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  ratingButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  ratingButtonSelected: {
    backgroundColor: '#e74c3c',
    borderColor: '#e74c3c',
  },
  ratingButtonText: {
    fontSize: 14,
    color: '#666',
  },
  ratingButtonTextSelected: {
    color: '#fff',
    fontWeight: 'bold',
  },
  submitRatingButton: {
    backgroundColor: '#28a745',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  submitRatingButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default OrdersScreen;
