import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://192.168.1.35:5000'; // Değiştirin: cep telefonunuzdan erişim için bilgisayarınızın IP'si

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [registerMode, setRegisterMode] = useState(false);

  const handleLogin = async () => {
    try {
      console.log('Attempting login to:', `${API_URL}/api/auth/login`);
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      console.log('Login response status:', res.status);
      const data = await res.json();
      console.log('Login response data:', data);
      if (res.ok) {
        await AsyncStorage.setItem('token', data.token);
        navigation.replace('Dashboard');
      } else {
        Alert.alert('Hata', data.error || 'Giriş başarısız');
      }
    } catch (err) {
      console.error('Login error:', err);
      Alert.alert('Hata', `Sunucu hatası: ${err.message}`);
    }
  };

  const handleRegister = async () => {
    try {
      console.log('Attempting register to:', `${API_URL}/api/auth/register`);
      const res = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      });
      console.log('Register response status:', res.status);
      const data = await res.json();
      console.log('Register response data:', data);
      if (res.ok) {
        Alert.alert('Başarılı', 'Kayıt başarılı! Giriş yapabilirsiniz.');
        setRegisterMode(false);
        setUsername(''); setEmail(''); setPassword('');
      } else {
        Alert.alert('Hata', data.error || 'Kayıt başarısız');
      }
    } catch (err) {
      console.error('Register error:', err);
      Alert.alert('Hata', `Sunucu hatası: ${err.message}`);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>EcoCampus</Text>
      <Text style={styles.subtitle}>{registerMode ? 'Kayıt Ol' : 'Giriş Yap'}</Text>
      
      {registerMode && (
        <TextInput
          style={styles.input}
          placeholder="Kullanıcı Adı"
          value={username}
          onChangeText={setUsername}
        />
      )}
      
      <TextInput
        style={styles.input}
        placeholder="E-posta"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      
      <TextInput
        style={styles.input}
        placeholder="Şifre"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      
      <TouchableOpacity 
        style={styles.button} 
        onPress={registerMode ? handleRegister : handleLogin}
      >
        <Text style={styles.buttonText}>
          {registerMode ? 'Kayıt Ol' : 'Giriş Yap'}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => setRegisterMode(!registerMode)}>
        <Text style={styles.link}>
          {registerMode ? 'Zaten hesabınız var mı? Giriş Yap' : 'Hesabınız yok mu? Kayıt Ol'}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => navigation.navigate('Home')}>
        <Text style={styles.link}>Vitrine Göz At</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginBottom: 8, color: '#4CAF50' },
  subtitle: { fontSize: 24, textAlign: 'center', marginBottom: 24, color: '#333' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 12, fontSize: 16, borderWidth: 1, borderColor: '#ddd' },
  button: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 8, marginBottom: 12 },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 18, fontWeight: 'bold' },
  link: { color: '#4CAF50', textAlign: 'center', marginTop: 12, fontSize: 16 }
});
