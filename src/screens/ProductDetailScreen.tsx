import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

export function ProductDetailScreen({ route }: any) {
  const { product } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{product.name}</Text>
      <Text>{product.description}</Text>
      
      {/* Платформа туралы ақпарат */}
      <View style={styles.platformBadge}>
        <Text>You are using: {Platform.OS === 'ios' ? 'Apple iOS' : 'Android'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  platformBadge: { 
    marginTop: 20, 
    padding: 10, 
    backgroundColor: Platform.select({ ios: '#e1f5fe', android: '#e8f5e9' }) 
  }
});