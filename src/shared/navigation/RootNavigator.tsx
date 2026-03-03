import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import type {RootStackParamList} from '@shared/types';
import {CatalogScreen} from '@features/catalog/CatalogScreen';
import {ProductDetailsScreen} from '@features/product-details/ProductDetailsScreen';
import {CartScreen} from '@features/cart/CartScreen';
import {CartIcon} from '@features/cart/components/CartIcon';
import {colors, typography} from '@shared/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTitleStyle: {
            ...typography.headline,
            color: colors.textPrimary,
          },
          headerTintColor: colors.textPrimary,
          headerBackTitle: 'Back',
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}>
        <Stack.Screen
          name="Catalog"
          component={CatalogScreen}
          options={({navigation}) => ({
            headerTitle: 'Shop',
            headerRight: () => (
              <CartIcon onPress={() => navigation.navigate('Cart')} />
            ),
          })}
        />
        <Stack.Screen
          name="ProductDetails"
          component={ProductDetailsScreen}
          options={({navigation}) => ({
            title: '',
            headerRight: () => (
              <CartIcon onPress={() => navigation.navigate('Cart')} />
            ),
          })}
        />
        <Stack.Screen
          name="Cart"
          component={CartScreen}
          options={{
            title: 'Cart',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
