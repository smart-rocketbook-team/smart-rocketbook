
import { StyleSheet, Text, type TextProps } from 'react-native';

import {
  Fonts,
  ThemeColor,
  Typography,
} from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  type?:
    | 'default'
    | 'title'
    | 'small'
    | 'smallBold'
    | 'subtitle'
    | 'link'
    | 'linkPrimary'
    | 'code';
  themeColor?: ThemeColor;
};

export function ThemedText({
  style,
  type = 'default',
  themeColor,
  ...rest
}: ThemedTextProps) {
  const theme = useTheme();

  return (
    <Text
      style={[
        {
          color: theme[themeColor ?? 'text'],
          fontFamily: type === 'code' ? Fonts.mono : Fonts.sans,
        },
        styles[type],
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    ...Typography.bodyLarge,
  },
  title: {
    ...Typography.headlineLargeMobile,
  },
  subtitle: {
    ...Typography.headlineMedium,
  },
  small: {
    ...Typography.bodySmall,
  },
  smallBold: {
    ...Typography.labelLarge,
  },
  link: {
    ...Typography.bodyMedium,
  },
  linkPrimary: {
    ...Typography.bodyMedium,
    color: '#A65B61',
  },
  code: {
    fontSize: 12,
    fontWeight: '700',
  },
});
