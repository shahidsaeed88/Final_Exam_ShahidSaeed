import React, { useState, useEffect } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }: any) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [storedUser, setStoredUser] = useState<any>(null);

  // 🔹 Load saved user data
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const userData = await AsyncStorage.getItem('user');
        if (userData) {
          setStoredUser(JSON.parse(userData));
        }
      } catch (error) {
        console.log('Error loading user data:', error);
      }
    };
    loadUserData();
  }, []);

  // 🔹 Handle Login
  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert('Missing Fields', 'Please enter both username and password.');
      return;
    }

    if (!storedUser) {
      Alert.alert('Error', 'No user found. Please sign up first.');
      return;
    }

    if (username === storedUser.username && password === storedUser.password) {
      Alert.alert('Success', 'Login successful!');
      navigation.navigate('NotesList');
    } else {
      Alert.alert('Login Failed', 'Invalid username or password.');
    }
  };

  return (
    <View style={styles.container}>
      {/* 🔹 Optional App Logo */}
      {/* <Image
        source={require('../assets/app_logo.png')}
        style={styles.logo}
        resizeMode="contain"
      /> */}

      <Text style={styles.heading}>Welcome Back 👋</Text>
      <Text style={styles.subHeading}>Log in to your account</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        placeholderTextColor="#888"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholderTextColor="#888"
      />

      <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
        <Text style={styles.btnText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
        <Text style={styles.signupText}>
          Don’t have an account? <Text style={styles.signupLink}>Sign Up</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F6FF', // soft blue background
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  logo: {
    width: 130,
    height: 130,
    marginBottom: 25,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E3A8A', // navy blue
    marginBottom: 8,
  },
  subHeading: {
    fontSize: 16,
    color: '#3B82F6', // bright blue
    marginBottom: 25,
  },
  input: {
    width: '90%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    color: '#1E3A8A',
    fontSize: 15,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#93C5FD', // light blue border
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  loginBtn: {
    width: '90%',
    height: 50,
    backgroundColor: '#2563EB', // blue button
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 25,
    shadowColor: '#2563EB',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 17,
  },
  signupText: {
    marginTop: 20,
    fontSize: 15,
    color: '#1E3A8A',
  },
  signupLink: {
    fontWeight: '700',
    color: '#2563EB',
  },
});
