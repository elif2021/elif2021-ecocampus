import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Image, StyleSheet, Alert, Modal, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

const API_URL = 'http://192.168.1.35:5000';

export default function DashboardScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  
  // Form states
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('0');
  const [category, setCategory] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  
  // Category form states
  const [categoryName, setCategoryName] = useState('');
  const [categoryIcon, setCategoryIcon] = useState('');
  
  // Modal
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDescription, setSelectedDescription] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  // Ekrana her dönüşte ürünleri yenile
  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    console.log('Loading data from API...');
    const token = await AsyncStorage.getItem('token');
    console.log('Token:', token ? 'exists' : 'none');
    
    // Products fetch with timeout
    const productsController = new AbortController();
    const productsTimeout = setTimeout(() => productsController.abort(), 10000);
    
    fetch(`${API_URL}/api/products`, {
      signal: productsController.signal,
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': 'Bearer ' + token } : {})
      }
    })
      .then(res => {
        clearTimeout(productsTimeout);
        console.log('Products response status:', res.status);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        console.log('Products data:', data);
        if (Array.isArray(data)) setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        clearTimeout(productsTimeout);
        console.error('Products fetch error:', err);
        console.error('Error message:', err.message);
        setLoading(false);
      });
    
    // Categories fetch with timeout
    const categoriesController = new AbortController();
    const categoriesTimeout = setTimeout(() => categoriesController.abort(), 10000);
    
    fetch(`${API_URL}/api/categories`, {
      signal: categoriesController.signal,
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    })
      .then(res => {
        clearTimeout(categoriesTimeout);
        console.log('Categories response status:', res.status);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        console.log('Categories data:', data);
        if (Array.isArray(data)) setCategories(data);
      })
      .catch(err => {
        clearTimeout(categoriesTimeout);
        console.error('Categories fetch error:', err);
      });
  };

  const handleAddProduct = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      console.log('Adding product, token:', token ? 'exists' : 'none');
      
      if (!token) {
        Alert.alert('Hata', 'Giriş yapmalısınız');
        return;
      }

      const productData = {
        title,
        price: parseInt(price) || 0,
        category_id: parseInt(category),
        image_url: imageUrl || '',
        description: description || ''
      };
      
      console.log('Product data to send:', productData);

      const res = await fetch(`${API_URL}/api/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify(productData)
      });

      console.log('Add product response status:', res.status);
      const data = await res.json();
      console.log('Add product response:', data);

      if (res.ok) {
        Alert.alert('Başarılı', 'İlan eklendi!');
        setShowForm(false);
        setTitle(''); setPrice('0'); setCategory(''); setImageUrl(''); setDescription('');
        loadData();
      } else {
        Alert.alert('Hata', data.error || 'İlan eklenemedi');
      }
    } catch (err) {
      console.error('Add product error:', err);
      Alert.alert('Hata', `İlan eklenemedi: ${err.message}`);
    }
  };

  const handleAddCategory = async () => {
    try {
      if (!categoryName.trim()) {
        Alert.alert('Hata', 'Kategori adı gerekli');
        return;
      }

      console.log('Adding category:', categoryName);

      const res = await fetch(`${API_URL}/api/categories`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: categoryName,
          icon: categoryIcon || null
        })
      });

      console.log('Add category response status:', res.status);
      const data = await res.json();
      console.log('Add category response:', data);

      if (res.ok) {
        Alert.alert('Başarılı', 'Kategori eklendi!');
        setShowCategoryForm(false);
        setCategoryName('');
        setCategoryIcon('');
        loadData(); // Kategorileri yeniden yükle
      } else {
        Alert.alert('Hata', data.error || 'Kategori eklenemedi');
      }
    } catch (err) {
      console.error('Add category error:', err);
      Alert.alert('Hata', `Kategori eklenemedi: ${err.message}`);
    }
  };

  const handleDelete = async (id) => {
    const token = await AsyncStorage.getItem('token');
    const res = await fetch(`${API_URL}/api/products/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': 'Bearer ' + token }
    });

    if (res.ok) {
      Alert.alert('Başarılı', 'İlan silindi!');
      loadData();
    } else {
      Alert.alert('Hata', 'Silinemedi');
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('token');
    navigation.replace('Home');
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {item.image_url && <Image source={{ uri: item.image_url }} style={styles.image} />}
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.price}>{item.price === 0 ? 'Bağış' : item.price + ' TL'}</Text>
      <Text style={styles.category}>Kategori: {item.category_id}</Text>
      
      <View style={styles.cardButtons}>
        <TouchableOpacity 
          style={styles.infoButton} 
          onPress={() => {
            setSelectedDescription(item.description || 'Bilgi yok');
            setModalVisible(true);
          }}
        >
          <Text style={styles.buttonText}>İletişim Bilgisi</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.editButton} 
          onPress={() => navigation.navigate('EditProduct', { productId: item.id })}
        >
          <Text style={styles.buttonText}>Düzenle</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.deleteButton} 
          onPress={() => {
            Alert.alert('Silme Onayı', 'Bu ilanı silmek istediğinize emin misiniz?', [
              { text: 'İptal', style: 'cancel' },
              { text: 'Sil', onPress: () => handleDelete(item.id), style: 'destructive' }
            ]);
          }}
        >
          <Text style={styles.buttonText}>Sil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Yükleniyor...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Dashboard</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.logoutText}>Çıkış</Text>
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity style={styles.addButton} onPress={() => setShowForm(!showForm)}>
        <Text style={styles.addButtonText}>{showForm ? '- Formu Kapat' : '+ Yeni İlan Ekle'}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.addButton, styles.categoryButton]} onPress={() => setShowCategoryForm(!showCategoryForm)}>
        <Text style={styles.addButtonText}>{showCategoryForm ? '- Formu Kapat' : '+ Yeni Kategori Ekle'}</Text>
      </TouchableOpacity>

      {showCategoryForm && (
        <View style={styles.form}>
          <TextInput 
            style={styles.input} 
            placeholder="Kategori Adı" 
            value={categoryName} 
            onChangeText={setCategoryName} 
          />
          <TextInput 
            style={styles.input} 
            placeholder="İkon (opsiyonel)" 
            value={categoryIcon} 
            onChangeText={setCategoryIcon} 
          />
          <TouchableOpacity style={styles.submitButton} onPress={handleAddCategory}>
            <Text style={styles.buttonText}>Kategori Ekle</Text>
          </TouchableOpacity>
        </View>
      )}
      
      {showForm && (
        <ScrollView style={styles.form}>
          <TextInput style={styles.input} placeholder="Başlık" value={title} onChangeText={setTitle} />
          <TextInput style={styles.input} placeholder="Fiyat (0 = Bağış)" value={price} onChangeText={setPrice} keyboardType="numeric" />
          <View style={styles.picker}>
            <Text>Kategori:</Text>
            {categories.map(cat => (
              <TouchableOpacity 
                key={cat.id} 
                style={[styles.categoryOption, category === cat.id.toString() && styles.selectedCategory]}
                onPress={() => setCategory(cat.id.toString())}
              >
                <Text>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TextInput style={styles.input} placeholder="Resim URL" value={imageUrl} onChangeText={setImageUrl} />
          <TextInput style={[styles.input, styles.textArea]} placeholder="İletişim Bilgisi / Açıklama" value={description} onChangeText={setDescription} multiline numberOfLines={4} />
          <TouchableOpacity style={styles.submitButton} onPress={handleAddProduct}>
            <Text style={styles.buttonText}>İlanı Ekle</Text>
          </TouchableOpacity>
        </ScrollView>
      )}
      
      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
      
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>İletişim Bilgisi / Açıklama</Text>
            <ScrollView style={styles.modalScroll}>
              <Text>{selectedDescription}</Text>
            </ScrollView>
            <TouchableOpacity style={styles.modalClose} onPress={() => setModalVisible(false)}>
              <Text style={styles.buttonText}>Kapat</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#4CAF50', padding: 20, paddingTop: 40, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  logoutText: { color: '#fff', fontSize: 16 },
  addButton: { backgroundColor: '#2196F3', padding: 15, margin: 16, borderRadius: 8 },
  categoryButton: { backgroundColor: '#FF9800', marginTop: 0 },
  addButtonText: { color: '#fff', textAlign: 'center', fontSize: 18, fontWeight: 'bold' },
  form: { backgroundColor: '#fff', padding: 16, margin: 16, borderRadius: 8, maxHeight: 400 },
  input: { backgroundColor: '#f5f5f5', padding: 12, borderRadius: 6, marginBottom: 12, fontSize: 16 },
  textArea: { height: 100 },
  picker: { marginBottom: 12 },
  categoryOption: { padding: 10, backgroundColor: '#f5f5f5', marginBottom: 6, borderRadius: 6 },
  selectedCategory: { backgroundColor: '#4CAF50' },
  submitButton: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 8 },
  list: { padding: 16 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 12, elevation: 2 },
  image: { width: '100%', height: 150, borderRadius: 8, marginBottom: 12 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  price: { fontSize: 16, color: '#4CAF50', fontWeight: 'bold', marginBottom: 4 },
  category: { fontSize: 14, color: '#666', marginBottom: 8 },
  cardButtons: { flexDirection: 'row', gap: 8 },
  infoButton: { flex: 1, backgroundColor: '#2196F3', padding: 10, borderRadius: 6 },
  editButton: { flex: 1, backgroundColor: '#FF9800', padding: 10, borderRadius: 6 },
  deleteButton: { flex: 1, backgroundColor: '#f44336', padding: 10, borderRadius: 6 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: '#fff', borderRadius: 12, padding: 20, maxHeight: '80%' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  modalScroll: { maxHeight: 300, marginBottom: 12 },
  modalClose: { backgroundColor: '#4CAF50', padding: 12, borderRadius: 8 }
});
