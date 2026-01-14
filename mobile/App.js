import React from 'react';
import { SafeAreaView } from 'react-native';
import ProductListScreen from './screens/ProductListScreen';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ProductListScreen />
    </SafeAreaView>
  );
}