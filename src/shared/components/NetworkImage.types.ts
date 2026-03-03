import type {StyleProp, ViewStyle, ImageStyle} from 'react-native';

export interface NetworkImageProps {
  uri: string;
  style?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
  accessibilityLabel?: string;
}
