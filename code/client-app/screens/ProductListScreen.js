import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';

const ProductListScreen = ({ route, navigation }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { restaurantId, category } = route.params || {};

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const query = [];
        if (restaurantId) query.push(`restaurantId=${restaurantId}`);
        if (category) query.push(`category=${category}`);
        const queryString = query.join('&');

        const res = await axios.get(`https://orderonthego-mern-stack-internship.onrender.com/api/products/fetch?${queryString}`);
        setProducts(res.data);
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [restaurantId, category]);

  const renderProduct = ({ item }) => (
    <TouchableOpacity 
      style={styles.productCard}
      onPress={() => navigation.navigate('ProductDetail', { productId: item._id })}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.productImage} />
      <Text style={styles.productName}>{item.productName}</Text>
      <Text style={styles.productDescription} numberOfLines={2}>
        {item.description}
      </Text>
      <View style={styles.priceContainer}>
        <Text style={styles.price}>₹{item.price}</Text>
        <Text style={styles.discount}>({item.discount}% off)</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>➜</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {category ? `${category.toUpperCase()} Items` : 'Menu'}
          </Text>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#e63946" />
          <Text style={styles.loadingText}>Loading products...</Text>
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
          {category ? `${category.toUpperCase()} Items` : 'Menu'}
        </Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {products.length > 0 ? (
          <FlatList
            data={products}
            renderItem={renderProduct}
            keyExtractor={(item) => item._id}
            numColumns={2}
            contentContainerStyle={styles.productsContainer}
            scrollEnabled={false}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No products available.</Text>
          </View>
        )}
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
    justifyContent:'center',
    padding: 20,
    backgroundColor: '#fff0f0',
    borderBottomWidth: 1,
    borderBottomColor: '#e63946',
  },
  backButton: {
    fontSize: 20,
    // backgroundColor:'#e63946',
    // color: 'white',
    color:'#e63946',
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
  productsContainer: {
    padding: 20,
  },
  productCard: {
    flex: 1,
    margin: 10,
    padding: 16,
    borderWidth: 1,
    borderColor: '#bebebe',
    borderRadius: 12,
    borderColor:'#e63946',
    borderWidth:2,
    backgroundColor: '#fff',
    shadowColor: '#e63946',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 3,
    fontFamily: 'Arial',
  },
  productImage: {
    width: '100%',
    height: 140,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 10,
    marginBottom: 5,
    fontFamily: 'Arial',
  },
  productDescription: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 10,
    fontFamily: 'Arial',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    fontFamily: 'Arial',
  },
  discount: {
    fontSize: 14,
    color: '#d10000',
    fontWeight: 'bold',
    fontFamily: 'Arial',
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    color: '#666666',
    textAlign: 'center',
    fontFamily: 'Arial',
  },
});

export default ProductListScreen;
