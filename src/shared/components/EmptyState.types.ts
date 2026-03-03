import type {AccessibilityRole} from 'react-native';

export interface EmptyStateProps {
  icon: string;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  accessibilityRole?: AccessibilityRole;
}
