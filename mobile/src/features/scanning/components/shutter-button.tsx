import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { Colors, Radius } from '@/constants/theme';

type ShutterButtonProps = {
  onPress: () => void;
  /** True while the camera is not ready. */
  isDisabled: boolean;
  /** True while a photo is being taken and saved. The button ignores taps meanwhile. */
  isCapturing: boolean;
};

export function ShutterButton({ onPress, isDisabled, isCapturing }: ShutterButtonProps) {
  const isInactive = isDisabled || isCapturing;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Take photo"
      accessibilityHint={isDisabled ? 'Available when the camera is ready' : undefined}
      accessibilityState={{ disabled: isInactive, busy: isCapturing }}
      disabled={isInactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.ring,
        isDisabled && styles.disabled,
        pressed && styles.pressed,
      ]}>
      <View style={styles.center}>
        {isCapturing && <ActivityIndicator color={Colors.light.onPrimary} />}
      </View>
    </Pressable>
  );
}

const SIZE = 80;

// The Scan screen keeps the dark camera frame in both themes, so these colors are fixed.
const styles = StyleSheet.create({
  ring: {
    width: SIZE,
    height: SIZE,
    padding: 6,
    borderRadius: Radius.full,
    borderWidth: 4,
    borderColor: Colors.light.roseSurface,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.full,
    borderWidth: 2,
    borderColor: Colors.light.onPrimary,
    backgroundColor: Colors.light.primary,
  },
  disabled: {
    opacity: 0.4,
  },
  pressed: {
    transform: [{ scale: 0.92 }],
  },
});
