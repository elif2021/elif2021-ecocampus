import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const API_URL = 'http://192.168.1.35:5000';

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('Fetching products from:', `${API_URL}/api/products`);
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 saniye timeout
    
    fetch(`${API_URL}/api/products`, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    })
      .then(res => {
        clearTimeout(timeoutId);
        console.log('Response status:', res.status);
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        console.log('Products data:', data);
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          console.warn('Data is not an array:', data);
        }
        setLoading(false);
      })
      .catch(err => {
        clearTimeout(timeoutId);
        console.error('Fetch error:', err);
        console.error('Error message:', err.message);
        console.error('Error name:', err.name);
        setLoading(false);
      });
    
    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {item.image_url && <Image source={{ uri: item.image_url }} style={styles.image} />}
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.price}>{item.price === 0 ? 'Bağış' : item.price + ' TL'}</Text>
      <Text style={styles.category}>Kategori: {item.category_id}</Text>
      <TouchableOpacity style={styles.disabledButton} disabled>
        <Text style={styles.disabledButtonText}>İletişim Bilgisi (Giriş Gerekli)</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>EcoCampus Vitrin</Text>
        <Text style={styles.headerSubtitle}>İletişim bilgileri sadece üyelere açık</Text>
      </View>
      
      <View style={styles.buttons}>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.buttonText}>Giriş Yap</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.registerButton]} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.buttonText}>Kayıt Ol</Text>
        </TouchableOpacity>
      </View>
      
      {loading ? (
        <Text style={styles.loading}>Yükleniyor...</Text>
      ) : products.length === 0 ? (
        <Text style={styles.noProducts}>Henüz ürün yok</Text>
      ) : (
        <FlatList
          data={products}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#4CAF50', padding: 20, paddingTop: 40 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#fff', textAlign: 'center' },
  headerSubtitle: { fontSize: 14, color: '#fff', textAlign: 'center', marginTop: 5 },
  buttons: { flexDirection: 'row', padding: 16, gap: 12 },
  button: { flex: 1, backgroundColor: '#4CAF50', padding: 12, borderRadius: 8 },
  registerButton: { backgroundColor: '#2196F3' },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 16, fontWeight: 'bold' },
  list: { padding: 16 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 12, elevation: 2 },
  image: { width: '100%', height: 150, borderRadius: 8, marginBottom: 12 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  price: { fontSize: 16, color: '#4CAF50', fontWeight: 'bold', marginBottom: 4 },
  category: { fontSize: 14, color: '#666', marginBottom: 8 },
  disabledButton: { backgroundColor: '#ccc', padding: 10, borderRadius: 6 },
  disabledButtonText: { color: '#666', textAlign: 'center' },
  loading: { textAlign: 'center', marginTop: 20, fontSize: 16 },
  noProducts: { textAlign: 'center', marginTop: 20, fontSize: 16, color: '#666' }
});
