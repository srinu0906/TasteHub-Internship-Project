import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  Image,
} from 'react-native';
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const LoginScreen = ({ navigation }) => {
  const { setUser } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        'https://orderonthego-mern-stack-internship.onrender.com/api/auth/user/login',
        { email, password }
      );
      setUser(res.data.user);
    } catch (err) {
      Alert.alert(
        'Login Failed',
        err.response?.data?.message || 'Server Error'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <RNSafeAreaView style={styles.container}>
      

      <View style={styles.authContainer}>

        <View style={styles.header}>
        <Image
          source={require('../assets/taste-hub.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>TasteHub</Text>
        {/* <Text style={styles.subtitle}>Order on the Go</Text> */}
      </View>
        <Text style={styles.authTitle}> Login</Text>
        
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
          />
          
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Logging in...' : 'Login'}
            </Text>
          </TouchableOpacity>
          
          <View style={styles.switchContainer}>
            <Text style={styles.switchText}>
              Don't have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.switchLink}>Register</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </RNSafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#fffdfd',
  },
  header: {
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 30,
    // backgroundColor: '#fff3df',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    // color: '#e63946',
    fontFamily: 'Arial',
  },
  subtitle: {
    fontSize: 16,
    color: '#e63946',
    marginTop: 5,
    fontFamily: 'Arial',
  },
  authContainer: {
    flex: 1,
    margin: 20,
    padding: 30,
    backgroundColor: '#ffffffff',
    borderRadius: 12,
    shadowColor: '#e63946',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
    borderTopWidth: 15,
    borderTopColor: '#e63946',
  },
  authTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e63946',
    textAlign: 'center',
    marginBottom: 30,
    fontFamily: 'Arial',
  },
  form: {
    gap: 15,
  },
  input: {
    padding: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#ffffff',
    fontFamily: 'Arial',
  },
  button: {
    backgroundColor: '#e63946',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  switchText: {
    fontSize: 14,
    color: '#666666',
    fontFamily: 'Arial',
  },
  switchLink: {
    fontSize: 14,
    color: '#e63946',
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
});

export default LoginScreen;

