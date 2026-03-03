import type {NativeStackScreenProps} from '@react-navigation/native-stack';

export type RootStackParamList = {
  Catalog: undefined;
  ProductDetails: {productId: string};
  Cart: undefined;
};

export type CatalogScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Catalog'
>;

export type ProductDetailsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'ProductDetails'
>;

export type CartScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Cart'
>;
