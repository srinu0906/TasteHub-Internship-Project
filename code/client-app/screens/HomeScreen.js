import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { BASE_URL } from '../config/config';
import ChatBotNative from '../components/ChatBotNative';

const categories = [
  {
    name: 'Breakfast',
    image: 'https://www.shutterstock.com/image-photo/south-indian-breakfast-vegetable-idly-260nw-283294874.jpg'
  },
  {
    name: 'Meals',
    image: 'https://rakskitchen.net/wp-content/uploads/2013/08/9634876480_20d7ac8196_o.jpg'
  },
  {
    name: 'Biriyani',
    image: 'https://5.imimg.com/data5/SELLER/Default/2020/9/TM/KJ/OG/2707316/mutton-biriyani-masala-500x500.jpg'
  },
  {
    name: 'Veg',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlSJrMlNj7HvyrNNJG6U82ady6rciMYqQtTw&s'
  },
  {
    name: 'Non-Veg',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiJKsEFGitxlp_2tMePrpOeOfisp1v9qeQ39Iu2epk-Cp4Csg_RImlPesjTR2vU7pEtLc&usqp=CAU'
  },
];

const HomeScreen = ({ navigation }) => {
  const [popularRestaurants, setPopularRestaurants] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchPromoted = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/restaurants/promoted`);
        setPopularRestaurants(res.data);
      } catch (err) {
        console.error('Error fetching promoted restaurants:', err);
      }
    };

    fetchPromoted();
  }, []);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/restaurants/all`);
        setRestaurants(res.data);
      } catch (err) {
        console.error('Error fetching restaurants:', err);
      }
    };

    fetchRestaurants();
  }, []);

  const renderCategory = ({ item }) => (
    <TouchableOpacity 
      style={styles.categoryCard}
      onPress={() => navigation.navigate('ProductList', { category: item.name.toLowerCase() })}
    >
      <Image source={{ uri: item.image }} style={styles.categoryImage} />
      <Text style={styles.categoryText}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderRestaurant = ({ item }) => (
    <TouchableOpacity 
      style={styles.restaurantCard}
      onPress={() => navigation.navigate('ProductList', { restaurantId: item._id })}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.restaurantImage} />
      <Text style={styles.restaurantName}>{item.restaurantName}</Text>
      <Text style={styles.restaurantRating}>
        ⭐{item.rating.toFixed(1)}/5{'\n'}
        {item.totalRatings} ratings
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      
        {/* Header */}
        <View style={styles.header}>
          <Image
            source={require('../assets/taste-hub.png')} // replace with your logo path
            style={styles.headerLogo}
            resizeMode="contain"
          />
          <Text style={styles.headerTitle}>TasteHub</Text>
          {/* <Text style={styles.headerSubtitle}>Order on the Go</Text> */}
          <TouchableOpacity
            onPress={() => setIsChatOpen((v) => !v)}
            style={{ marginLeft: 'auto', backgroundColor: '#e63946', width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' }}
          >
            <Text style={{ color: '#fff', fontSize: 18 }}>💬</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={{ paddingTop: 70 }} showsVerticalScrollIndicator={false}>
        {/* Greeting */}
        <Text style={styles.greeting}>Hi, {user?.userName || 'Guest'} !</Text>
        {/* Categories Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Categories</Text>
          <FlatList
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* Popular Restaurants Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Restaurants</Text>
          <FlatList
            data={popularRestaurants}
            renderItem={renderRestaurant}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.restaurantsList}
          />
        </View>

        {/* All Restaurants Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Explore Restaurants</Text>
          <FlatList
            data={restaurants}
            renderItem={renderRestaurant}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.restaurantsList}
          />
        </View>
        
      </ScrollView>
      <ChatBotNative isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffdfd',
  },
  scrollView: {
    flex: 1,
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
  headerSubtitle: {
    fontSize: 16,
    color: '#ffffff',
    marginTop: 5,
    fontFamily: 'Arial',
  },

  
  section: {
    marginTop: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000ff',
    marginLeft: 20,
    marginRight: 10,
    paddingBottom: 5,
    marginBottom: 15,
    fontFamily: 'Arial',
    borderBottomColor: '#00000094',
    borderBottomWidth: 1
  },
  greeting: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#e63946',
    marginLeft: 20,
    marginRight: 10,
    marginTop: 30,
    marginBottom: 30,
    fontFamily: 'Arial',
  },
  categoriesList: {
    paddingHorizontal: 20,
  },
  restaurantsList: {
    paddingHorizontal: 20,
  },
  categoryCard: {
    width: 120,
    height: 120,
    marginRight: 15,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#e63946',
    backgroundColor: '#e63946',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryImage: {
    width: '100%',
    height: 80,
    resizeMode: 'cover',
  },
  categoryText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    paddingHorizontal: 5,
    fontFamily: 'Arial',
  },
  restaurantCard: {
    width: 160,
    marginRight: 15,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e63946',
    backgroundColor: '#ffffff',
    overflow: 'hidden',
  },
  restaurantImage: {
    width: '100%',
    height: 100,
    resizeMode: 'cover',
  },
  restaurantName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
    padding: 10,
    fontFamily: 'Arial',
  },
  restaurantRating: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    paddingBottom: 10,
    fontFamily: 'Arial',
  },
});

export default HomeScreen;

