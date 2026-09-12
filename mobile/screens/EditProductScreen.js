import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';

const API_URL = 'http://192.168.1.35:5000';

export default function EditProductScreen({ route, navigation }) {
  const { productId } = route.params;
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('0');
  const [category, setCategory] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [categories, setCategories] = useState([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadProduct();
    loadCategories();
  }, []);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (permissionResult.granted === false) {
      Alert.alert('İzin Gerekli', 'Galeriden resim seçmek için izin vermelisiniz');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled) {
      uploadImage(result.assets[0].uri);
    }
  };

  const uploadImage = async (uri) => {
    try {
      setUploading(true);
      const token = await AsyncStorage.getItem('token');

      const filename = uri.split('/').pop();
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image/jpeg';

      const formData = new FormData();
      formData.append('image', {
        uri,
        name: filename,
        type
      });

      const res = await fetch(`${API_URL}/api/upload`, {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer ' + token
        },
        body: formData
      });

      const data = await res.json();
      
      if (res.ok && data.url) {
        setImageUrl(data.url);
        Alert.alert('Başarılı', 'Resim yüklendi!');
      } else {
        Alert.alert('Hata', data.error || 'Resim yüklenemedi');
      }
    } catch (error) {
      console.error('Upload error:', error);
      Alert.alert('Hata', 'Resim yüklenemedi');
    } finally {
      setUploading(false);
    }
  };

  const loadProduct = async () => {
    const token = await AsyncStorage.getItem('token');
    fetch(`${API_URL}/api/products/${productId}`, {
      headers: { 'Authorization': 'Bearer ' + token }
    })
      .then(res => res.json())
      .then(data => {
        setTitle(data.title);
        setPrice(data.price.toString());
        setCategory(data.category_id?.toString() || '');
        setImageUrl(data.image_url || '');
        setDescription(data.description || '');
        setLoading(false);
      })
      .catch(() => {
        Alert.alert('Hata', 'Ürün yüklenemedi');
        navigation.goBack();
      });
  };

  const loadCategories = () => {
    fetch(`${API_URL}/api/categories`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setCategories(data);
      });
  };

  const handleUpdate = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      console.log('Updating product:', productId);
      console.log('Token:', token ? 'exists' : 'none');
      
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
      
      console.log('Update data:', productData);

      const res = await fetch(`${API_URL}/api/products/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify(productData)
      });

      console.log('Update response status:', res.status);
      const data = await res.json();
      console.log('Update response data:', data);

      if (res.ok) {
        Alert.alert('Başarılı', 'İlan güncellendi!', [
          {
            text: 'Tamam',
            onPress: () => navigation.goBack()
          }
        ]);
      } else {
        Alert.alert('Hata', data.error || 'Güncellenemedi');
      }
    } catch (err) {
      console.error('Update error:', err);
      Alert.alert('Hata', `Güncellenemedi: ${err.message}`);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Yükleniyor...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>İlanı Düzenle</Text>
      </View>
      
      <View style={styles.form}>
        <Text style={styles.label}>İlan Başlığı *</Text>
        <TextInput style={styles.input} placeholder="Başlık" value={title} onChangeText={setTitle} />
        
        <Text style={styles.label}>Fiyat (TL) *</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Fiyat (0 = Bağış)" 
          value={price} 
          onChangeText={setPrice} 
          keyboardType="numeric" 
        />
        <Text style={styles.help}>Bağış için 0 yazabilirsiniz</Text>
        
        <Text style={styles.label}>Kategori *</Text>
        <View style={styles.categoryContainer}>
          {categories.map(cat => (
            <TouchableOpacity 
              key={cat.id} 
              style={[styles.categoryOption, category === cat.id.toString() && styles.selectedCategory]}
              onPress={() => setCategory(cat.id.toString())}
            >
              <Text style={category === cat.id.toString() && styles.selectedCategoryText}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <Text style={styles.label}>Resim</Text>
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={styles.imagePreview} />
        ) : null}
        <TouchableOpacity 
          style={[styles.imageButton, uploading && styles.imageButtonDisabled]} 
          onPress={pickImage}
          disabled={uploading}
        >
          <Text style={styles.imageButtonText}>
            {uploading ? '📤 Yükleniyor...' : '📷 Galeriden Resim Seç'}
          </Text>
        </TouchableOpacity>
        <Text style={styles.orText}>veya</Text>
        <TextInput 
          style={styles.input} 
          placeholder="https://example.com/resim.jpg" 
          value={imageUrl} 
          onChangeText={setImageUrl} 
        />
        <Text style={styles.help}>Resim bağlantısı girebilirsiniz (opsiyonel)</Text>
        
        <Text style={styles.label}>İletişim Bilgisi / Açıklama</Text>
        <TextInput 
          style={[styles.input, styles.textArea]} 
          placeholder="Telefon, e-posta veya açıklama" 
          value={description} 
          onChangeText={setDescription} 
          multiline 
          numberOfLines={5} 
        />
        <Text style={styles.help}>Sadece giriş yapan kullanıcılar görebilir</Text>
        
        <View style={styles.buttons}>
          <TouchableOpacity style={styles.updateButton} onPress={handleUpdate}>
            <Text style={styles.buttonText}>✓ Güncelle</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
            <Text style={styles.buttonText}>✕ İptal</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#4CAF50', padding: 20, paddingTop: 40 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff', textAlign: 'center' },
  form: { padding: 16 },
  label: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 8, marginTop: 12 },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 6, marginBottom: 8, fontSize: 16, borderWidth: 1, borderColor: '#ddd' },
  textArea: { height: 120 },
  help: { fontSize: 12, color: '#666', marginBottom: 8 },
  categoryContainer: { marginBottom: 8 },
  categoryOption: { padding: 12, backgroundColor: '#fff', marginBottom: 6, borderRadius: 6, borderWidth: 1, borderColor: '#ddd' },
  selectedCategory: { backgroundColor: '#4CAF50', borderColor: '#4CAF50' },
  selectedCategoryText: { color: '#fff', fontWeight: 'bold' },
  buttons: { flexDirection: 'row', gap: 12, marginTop: 20 },
  updateButton: { flex: 1, backgroundColor: '#4CAF50', padding: 15, borderRadius: 8 },
  cancelButton: { flex: 1, backgroundColor: '#666', padding: 15, borderRadius: 8 },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 16, fontWeight: 'bold' },
  imageButton: { backgroundColor: '#2196F3', padding: 15, borderRadius: 8, marginBottom: 8 },
  imageButtonDisabled: { backgroundColor: '#ccc' },
  imageButtonText: { color: '#fff', textAlign: 'center', fontSize: 16, fontWeight: 'bold' },
  imagePreview: { width: '100%', height: 200, borderRadius: 8, marginBottom: 12 },
  orText: { textAlign: 'center', color: '#666', marginVertical: 8, fontSize: 14 }
});
