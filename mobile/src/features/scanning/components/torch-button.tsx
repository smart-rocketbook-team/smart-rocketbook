import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet } from 'react-native';

import { Colors, Radius } from '@/constants/theme';

type TorchButtonProps = {
  isOn: boolean;
  onToggle: () => void;
};

export function TorchButton({ isOn, onToggle }: TorchButtonProps) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel="Light"
      accessibilityState={{ checked: isOn }}
      onPress={onToggle}
      style={({ pressed }) => [styles.button, isOn && styles.buttonOn, pressed && styles.pressed]}>
      <SymbolView
        name={
          isOn
            ? { ios: 'flashlight.on.fill', android: 'flashlight_on', web: 'flashlight_on' }
            : { ios: 'flashlight.off.fill', android: 'flashlight_off', web: 'flashlight_off' }
        }
        size={20}
        tintColor={isOn ? Colors.light.onRoseSurface : Colors.dark.text}
      />
    </Pressable>
  );
}

// The Scan screen keeps the dark camera frame in both themes, so these colors are fixed.
const styles = StyleSheet.create({
  button: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    backgroundColor: Colors.dark.surface,
  },
  buttonOn: {
    borderColor: Colors.light.roseSurface,
    backgroundColor: Colors.light.roseSurface,
  },
  pressed: {
    opacity: 0.7,
  },
});
