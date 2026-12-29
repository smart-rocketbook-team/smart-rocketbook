import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Spacing } from '@/constants/theme';

export type CameraPreviewProps = {
  /** Whether the camera should run. False while the Scan screen is not in view. */
  isActive: boolean;
};

/**
 * PLACEHOLDER, owned by Person 2: replace the body with the live camera in this same file.
 *
 * The Scan screen renders this only after camera permission is granted, inside a container
 * that sets its size and clips its rounded corners, so it should fill its parent.
 */
export function CameraPreview(_props: CameraPreviewProps) {
  return (
    <View style={styles.container}>
      <ThemedText style={styles.label}>Camera preview is not connected yet</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.four,
    backgroundColor: Colors.dark.surface,
  },
  label: {
    color: Colors.dark.textSecondary,
    textAlign: 'center',
  },
});
