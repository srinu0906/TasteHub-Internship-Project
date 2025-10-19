import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../context/AuthContext';

const ProfileScreen = () => {
  const { user, setUser } = useContext(AuthContext);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            setUser(null);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
              <Image
                source={require('../assets/taste-hub.png')} // replace with your logo path
                style={styles.headerLogo}
                resizeMode="contain"
              />
              <Text style={styles.headerTitle}>Profile</Text>
              {/* <Text style={styles.headerSubtitle}>Order on the Go</Text> */}
            </View>

      <View style={styles.profilePage}>
        <Text style={styles.pageTitle}>User Profile</Text>
        
        <View style={styles.profileCard}>
          <View style={styles.profileInfo}>
            <Text style={styles.label}>Username:</Text>
            <Text style={styles.value}>{user?.userName || 'N/A'}</Text>
          </View>
          
          <View style={styles.profileInfo}>
            <Text style={styles.label}>Email:</Text>
            <Text style={styles.value}>{user?.email || 'N/A'}</Text>
          </View>
          
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffdfd',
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e63946',
    fontFamily: 'Arial',
  },
  subtitle: {
    fontSize: 14,
    color: '#e63946',
    marginTop: 5,
    fontFamily: 'Arial',
  },
  profilePage: {
    flex: 1,
    padding: 30,
      marginTop: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e63946',
    marginBottom: 30,
    fontFamily: 'Arial',
  },
  profileCard: {
    width: '100%',
    maxWidth: 400,
    padding: 30,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#e63946',
    borderColor: '#ff4d4d',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
    alignItems: 'center',
  },
  profileInfo: {
    width: '100%',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5,
    fontFamily: 'Arial',
  },
  value: {
    fontSize: 18,
    color: '#666666',
    fontFamily: 'Arial',
  },
  logoutButton: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 30,
    backgroundColor: '#ff4d4d',
    borderRadius: 6,
    alignItems: 'center',
    minWidth: 120,
  },
  logoutButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
});

export default ProfileScreen;
