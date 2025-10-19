import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const OrdersScreen = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [liveOrders, setLiveOrders] = useState([]);
  const [historyOrders, setHistoryOrders] = useState([]);
  const [productCache, setProductCache] = useState({});
  const [ratings, setRatings] = useState({}); // restaurantId -> rating number

  const fetchProductDetails = async (productId) => {
    if (productCache[productId]) return productCache[productId];
    try {
      const res = await axios.get(
        `https://orderonthego-mern-stack-internship.onrender.com/api/products/fetch?id=${productId}`
      );
      if (Array.isArray(res.data) && res.data.length > 0) {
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
    if (!user?._id) return;
    try {
      setLoading(true);
      const res = await axios.get(
        `https://orderonthego-mern-stack-internship.onrender.com/api/orders/history?userId=${user._id}`
      );
      const allOrders = Array.isArray(res.data) ? res.data : [];

      const live = allOrders.filter((o) =>
        String(o.status || '').toLowerCase() !== 'delivered'
      );
      const history = allOrders.filter((o) =>
        String(o.status || '').toLowerCase() === 'delivered'
      );

      setLiveOrders(live);
      setHistoryOrders(history);

      const uniqueIds = [
        ...new Set(
          allOrders.flatMap((order) =>
            Array.isArray(order.items) ? order.items.map((i) => i.productId) : []
          )
        ),
      ].filter(Boolean);

      await Promise.all(uniqueIds.map((id) => fetchProductDetails(id)));
    } catch (err) {
      console.error('Failed to fetch orders', err);
      Alert.alert('Error', 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?._id]);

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

  // const handleRatingSubmit = async (restaurantId) => {
  //   const rating = ratings[restaurantId];
  //   if (!rating || isNaN(rating)) {
  //     Alert.alert('Validation', 'Please select a valid rating');
  //     return;
  //   }
  //   try {
  //     await axios.post(
  //       `https://orderonthego-mern-stack-internship.onrender.com/api/restaurants/rating?restaurantId=${restaurantId}&rating=${rating}`
  //     );
  //     Alert.alert('Success', 'Rating submitted successfully!');
  //   } catch (err) {
  //     console.error('Failed to submit rating:', err);
  //     Alert.alert('Error', 'Failed to submit rating');
  //   }
  // };

  const renderItems = (items) => {
    if (!Array.isArray(items)) return null;
    return items.map((item) => {
      const product = productCache[item.productId];
      return (
        <View key={item.productId} style={styles.orderItem}>
          <Image
            source={{ uri: product?.imageUrl || 'https://via.placeholder.com/60' }}
            style={styles.itemImage}
          />
          <Text style={styles.itemText}>
            {(product?.productName || item.productId) + ' × ' + item.quantity}
          </Text>
        </View>
      );
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
          <Image
            source={require('../assets/taste-hub.png')} // replace with your logo path
            style={styles.headerLogo}
            resizeMode="contain"
          />
          <Text style={styles.headerTitle}>Orders</Text>
          {/* <Text style={styles.headerSubtitle}>Order on the Go</Text> */}
        </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerRow}>
          <Text style={styles.sectionTitle}>📦 Live Orders</Text>
          <TouchableOpacity style={styles.refreshButton} onPress={fetchOrders}>
            <Text style={styles.refreshButtonText}>🔄 Refresh</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#e63946" style={{ marginTop: 16 }} />
        ) : liveOrders.length === 0 ? (
          <Text style={styles.emptyText}>No ongoing orders.</Text>
        ) : (
          <View style={styles.orderList}>
            {liveOrders.map((order) => (
              <View key={order._id} style={styles.orderCard}>
                <Text style={styles.orderText}>
                  <Text style={styles.bold}>Order ID: </Text>
                  {order._id}
                </Text>
                <Text style={styles.orderText}>
                  <Text style={styles.bold}>Status: </Text>
                  <Text style={styles.orderStatus}>{order.status}</Text>
                </Text>
                <Text style={styles.orderText}>
                  <Text style={styles.bold}>Items:</Text>
                </Text>
                <View>{renderItems(order.items)}</View>
                <Text style={styles.orderText}>
                  <Text style={styles.bold}>Total Price: </Text>₹{order.totalPrice}
                </Text>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => handleCancelOrder(order._id)}
                >
                  <Text style={styles.actionButtonText}>Cancel Order</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        <Text style={[styles.sectionTitle, { marginTop: 30 }]}>📜 Order History</Text>
        {historyOrders.map((order) => (
          <View key={order._id} style={styles.orderCard}>
            <Text style={styles.orderText}>
              <Text style={styles.bold}>Order ID: </Text>
              {order._id}
            </Text>
            <Text style={styles.orderText}>
              <Text style={styles.bold}>Status: </Text>
              <Text style={styles.orderStatus}>{order.status}</Text>
            </Text>
            <Text style={styles.orderText}>
              <Text style={styles.bold}>Items:</Text>
            </Text>
            <View>{renderItems(order.items)}</View>
            <Text style={styles.orderText}>
              <Text style={styles.bold}>Total Price: </Text>₹{order.totalPrice}
            </Text>
            {order?.createdAt ? (
              <Text style={[styles.orderText, styles.bold]}>
                {String(order.createdAt)}
              </Text>
            ) : null}

            {/* Rating section */}
            {/* <View style={{ marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.orderText}>Rate this order: </Text>
              <View style={styles.ratingRow}>
                {[1, 2, 3, 4, 5].map((num) => (
                  <TouchableOpacity
                    key={num}
                    style={[
                      styles.ratingDot,
                      ratings[order.restaurantId] === num && styles.ratingDotActive,
                    ]}
                    onPress={() =>
                      setRatings((prev) => ({ ...prev, [order.restaurantId]: num }))
                    }
                  >
                    <Text style={styles.ratingDotText}>{num}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity
                style={[styles.actionButton, { marginLeft: 10 }]}
                onPress={() => handleRatingSubmit(order.restaurantId)}
              >
                <Text style={styles.actionButtonText}>Submit Rating</Text>
              </TouchableOpacity>
            </View> */}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
   header: {
    position: 'absolute',   // fixed-like behavior
    top: 0,
    left: 0,
    right: 0,
    height: 100,
    padding: 20,
    paddingTop:40,
    paddingBottom:10,
    // marginBottom:50,
    backgroundColor: '#fff0f0',
    // alignItems: 'center',
    flexDirection: 'row',     // horizontal layout
    // justifyContent: 'center', // center both logo and text
    borderBottomWidth: 1,
    borderBottomColor: 'red',
    zIndex:100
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
  scrollContent: {
    padding: 20,
    marginTop: 80,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    marginTop: 10,
    color: '#333',
    // borderBottomWidth: 2,
    // borderBottomColor: '#eee',
    paddingBottom: 5,
    fontSize: 20,
    fontWeight: '700',
  },
  refreshButton: {
    backgroundColor: '#ff4d4f',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  refreshButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  orderList: {
    marginTop: 16,
  },
  orderCard: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 16,
    marginBottom: 16,
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: 'rgba(255,0,0,0.5)',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  orderText: {
    marginVertical: 2,
    color: '#333',
  },
  bold: {
    fontWeight: '700',
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 8,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  itemText: {
    fontSize: 15,
    color: '#333',
  },
  actionButton: {
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#ff4d4f',
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  orderStatus: {
    color: 'red',
    fontWeight: 'bold',
  },
  emptyText: {
    marginTop: 12,
    color: '#666',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 6,
  },
  ratingDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    marginHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  ratingDotActive: {
    backgroundColor: '#fff0f0',
    borderColor: '#ff4d4f',
  },
  ratingDotText: {
    color: '#333',
    fontWeight: '700',
  },
});

export default OrdersScreen;
