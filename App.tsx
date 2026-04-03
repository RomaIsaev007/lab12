import React from 'react';
import { StatusBar } from 'expo-status-bar'; // [cite: 421]
import { NavigationContainer } from '@react-navigation/native'; // [cite: 421, 455]
import { createNativeStackNavigator } from '@react-navigation/native-stack'; // [cite: 421, 455]
import { SafeAreaProvider } from 'react-native-safe-area-context'; // [cite: 422]

// Өзіңіз жасаған экрандар мен деректерді импорттау
import { ProductListScreen } from './src/screens/ProductListScreen'; // [cite: 422]
import { ProductDetailScreen } from './src/screens/ProductDetailScreen'; // [cite: 422]
import { Product } from './src/data/products'; // [cite: 423]

// Навигация үшін типтерді анықтау [cite: 423, 454]
type RootStackParamList = {
  ProductList: undefined;
  ProductDetail: { product: Product };
};

const Stack = createNativeStackNavigator<RootStackParamList>(); // [cite: 424, 455]

export default function App() {
  return (
    <SafeAreaProvider> 
      <NavigationContainer> 
        <StatusBar style="auto" /> 
        <Stack.Navigator
          initialRouteName="ProductList"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#0066cc', // Көк түсті жоғарғы панель [cite: 425, 460]
            },
            headerTintColor: '#fff', // Мәтін түсі ақ [cite: 425, 460]
            headerTitleStyle: {
              fontWeight: 'bold', // Қалың қаріп [cite: 425, 460]
            },
          }}
        >
          {/* Өнімдер тізімі экраны [cite: 425] */}
          <Stack.Screen
            name="ProductList"
            component={ProductListScreen}
            options={{ title: 'Product Catalog' }} 
          />
          
          {/* Өнімнің толық сипаттамасы экраны [cite: 425] */}
          <Stack.Screen
            name="ProductDetail"
            component={ProductDetailScreen}
            options={({ route }) => ({ 
              title: route.params.product.name // Таңдалған өнімнің атын тақырыпқа шығару [cite: 425]
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}