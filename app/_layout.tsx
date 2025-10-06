import { Stack } from 'expo-router';
import { CartProvider } from '../CartContext';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';

export default function RootLayout() {
  return (
    <CartProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeArea}>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="login" />
            <Stack.Screen name="signup" />
            <Stack.Screen name="menu" />
            <Stack.Screen name="cart" />
            <Stack.Screen name="checkout" />
          </Stack>
        </SafeAreaView>
      </SafeAreaProvider>
    </CartProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,

    backgroundColor: '#1e1e1e', // consistent background
  },
});
