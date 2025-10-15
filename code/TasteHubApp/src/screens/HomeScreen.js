import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const categories = [
  { name: 'Breakfast', image: 'https://www.shutterstock.com/image-photo/south-indian-breakfast-vegetable-idly-260nw-283294874.jpg' },
  { name: 'Meals', image: 'https://rakskitchen.net/wp-content/uploads/2013/08/9634876480_20d7ac8196_o.jpg' },
  { name: 'Biriyani', image: 'https://5.imimg.com/data5/SELLER/Default/2020/9/TM/KJ/OG/2707316/mutton-biriyani-masala-500x500.jpg' },
  { name: 'Veg', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlSJrMlNj7HvyrNNJG6U82ady6rciMYqQtTw&s' },
  { name: 'Non-Veg', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiJKsEFGitxlp_2tMePrpOeOfisp1v9qeQ39Iu2epk-Cp4Csg_RImlPesjTR2vU7pEtLc&usqp=CAU' },
];

const HomeScreen = () => {
  const navigation = useNavigation();
  const { user } = useAuth();
  const [popularRestaurants, setPopularRestaurants] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [allItems, setAllItems] = useState([]);

  useEffect(() => {
    const fetchPromoted = async () => {
      try {
        const res = await axios.get('https://orderonthego-mern-stack-internship.onrender.com/api/restaurants/promoted');
        setPopularRestaurants(res.data);
      } catch (err) {
        console.error('Error fetching promoted restaurants:', err);
      }
    };

    const fetchRestaurants = async () => {
      try {
        const res = await axios.get('https://orderonthego-mern-stack-internship.onrender.com/api/restaurants/all');
        setRestaurants(res.data);
      } catch (err) {
        console.error('Error fetching restaurants:', err);
      }
    };

    const fetchSearchData = async () => {
      try {
        const [productsRes, restaurantsRes] = await Promise.all([
          axios.get('https://orderonthego-mern-stack-internship.onrender.com/api/products/fetch'),
          axios.get('https://orderonthego-mern-stack-internship.onrender.com/api/restaurants/all'),
        ]);

        const products = productsRes.data.map(p => ({
          id: p._id,
          name: p.productName,
          type: 'product',
          image: p.imageUrl
        }));

        const restaurants = restaurantsRes.data.map(r => ({
          id: r._id,
          name: r.restaurantName,
          type: 'restaurant',
          image: r.imageUrl
        }));

        setAllItems([...products, ...restaurants]);
      } catch (err) {
        console.error('Error fetching search data', err);
      }
    };

    fetchPromoted();
    fetchRestaurants();
    fetchSearchData();
  }, []);

  const handleSearchChange = (text) => {
    setSearchTerm(text);
    if (!text.trim()) {
      setSuggestions([]);
      return;
    }

    const filtered = allItems.filter(
      item => item.name && item.name.toLowerCase().includes(text.toLowerCase())
    );

    setSuggestions(filtered);
  };

  const handleSuggestionClick = (item) => {
    setSearchTerm('');
    setSuggestions([]);
    if (item.type === 'product') {
      navigation.navigate('ProductDetail', { id: item.id });
    } else {
      navigation.navigate('ProductList', { restaurantId: item.id });
    }
  };

  const navigateToCategory = (categoryName) => {
    navigation.navigate('ProductList', { category: categoryName.toLowerCase() });
  };

  const navigateToRestaurant = (restaurantId) => {
    navigation.navigate('ProductList', { restaurantId });
  };

  const navigateToAuth = () => {
    if (!user) {
      navigation.navigate('Login');
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>
            <Text style={styles.redText}>TasteHub</Text>
          </Text>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for food or restaurants..."
            value={searchTerm}
            onChangeText={handleSearchChange}
          />
          {suggestions.length > 0 && (
            <View style={styles.suggestionsContainer}>
              {suggestions.map(item => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.suggestionItem}
                  onPress={() => handleSuggestionClick(item)}
                >
                  <Image
                    source={{ uri: item.image || '/images/default.png' }}
                    style={styles.suggestionImage}
                  />
                  <Text style={styles.suggestionText}>
                    {item.name} <Text style={styles.typeText}>({item.type})</Text>
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Auth Buttons */}
        {!user ? (
          <View style={styles.authButtons}>
            <TouchableOpacity
              style={styles.authButton}
              onPress={() => navigation.navigate('Login')}
            >
              <Text style={styles.authButtonText}>Login</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.authButton}
              onPress={() => navigation.navigate('Register')}
            >
              <Text style={styles.authButtonText}>Register</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.userSection}>
            <TouchableOpacity
              style={styles.userButton}
              onPress={() => navigation.navigate('Orders')}
            >
              <Text style={styles.userButtonText}>📦 Orders</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.userButton}
              onPress={() => navigation.navigate('Cart')}
            >
              <Text style={styles.userButtonText}>🛒 Cart</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.userButton}
              onPress={() => navigation.navigate('Profile')}
            >
              <Text style={styles.userButtonText}>👤 Profile</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.categoriesContainer}>
            {categories.map((cat, index) => (
              <TouchableOpacity
                key={index}
                style={styles.categoryCard}
                onPress={() => navigateToCategory(cat.name)}
              >
                <Image source={{ uri: cat.image }} style={styles.categoryImage} />
                <Text style={styles.categoryText}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Popular Restaurants */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Restaurants</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.restaurantsContainer}>
            {popularRestaurants.map((rest, index) => (
              <TouchableOpacity
                key={index}
                style={styles.restaurantCard}
                onPress={() => navigateToRestaurant(rest._id)}
              >
                <Image source={{ uri: rest.imageUrl }} style={styles.restaurantImage} />
                <Text style={styles.restaurantName}>{rest.restaurantName}</Text>
                <Text style={styles.restaurantRating}>
                  ⭐{rest.rating.toFixed(1)}/5{'\n'}
                  {rest.totalRatings} ratings
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* All Restaurants */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Explore Restaurants</Text>
        <View style={styles.restaurantsGrid}>
          {restaurants.map((rest, index) => (
            <TouchableOpacity
              key={index}
              style={styles.restaurantCard}
              onPress={() => navigateToRestaurant(rest._id)}
            >
              <Image source={{ uri: rest.imageUrl }} style={styles.restaurantImage} />
              <Text style={styles.restaurantName}>{rest.restaurantName}</Text>
              <Text style={styles.restaurantRating}>
                ⭐{rest.rating.toFixed(1)}/5{'\n'}
                {rest.totalRatings} ratings
              </Text>
            </TouchableOpacity>
          ))}
        </View>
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
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  redText: {
    color: '#e74c3c',
  },
  searchContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  suggestionsContainer: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    zIndex: 1000,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  suggestionImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  suggestionText: {
    fontSize: 14,
    flex: 1,
  },
  typeText: {
    color: '#666',
    fontSize: 12,
  },
  authButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  authButton: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
    flex: 0.4,
    alignItems: 'center',
  },
  authButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  userSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  userButton: {
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e74c3c',
  },
  userButtonText: {
    color: '#e74c3c',
    fontWeight: 'bold',
    fontSize: 12,
  },
  section: {
    marginVertical: 16,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  categoriesContainer: {
    flexDirection: 'row',
  },
  categoryCard: {
    backgroundColor: '#fff',
    marginRight: 12,
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: 100,
  },
  categoryImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  restaurantsContainer: {
    flexDirection: 'row',
  },
  restaurantsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  restaurantCard: {
    backgroundColor: '#fff',
    marginBottom: 12,
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: '48%',
  },
  restaurantImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 8,
  },
  restaurantName: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  restaurantRating: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});

export default HomeScreen;
