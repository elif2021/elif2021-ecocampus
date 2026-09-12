import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet, SafeAreaView } from 'react-native';

const API_URL = 'http://192.168.1.35:5000';

export default function ProductListScreen() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/api/products`)
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.title}</Text>
      <Text>{item.price === 0 ? 'Bağış' : item.price + ' TL'}</Text>
      <Text>Kategori: {item.category_id}</Text>
      <Image source={{ uri: item.image_url }} style={styles.image} />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Ürünler</Text>
      {loading ? <Text>Yükleniyor...</Text> : (
        <FlatList
          data={products}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  card: { marginBottom: 16, padding: 12, borderWidth: 1, borderColor: '#eee', borderRadius: 8 },
  title: { fontSize: 18, fontWeight: 'bold' },
  image: { width: 100, height: 100, marginTop: 8 },
});
