import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, PageMargin, Radius, Spacing, Typography } from '@/constants/theme';

/**
 * - `requestable`: the system can still show its permission dialog.
 * - `blocked`: only the system settings can turn the camera on.
 * - `restricted`: a device policy, such as parental controls, blocks the camera.
 */
export type CameraPermissionNoticeReason = 'requestable' | 'blocked' | 'restricted';

type CameraPermissionNoticeProps = {
  reason: CameraPermissionNoticeReason;
  onRequestPermission: () => void;
};

const COPY = {
  requestable: {
    title: 'Allow camera access',
    message: 'Smart Rocketbook needs your camera to scan notebook pages.',
    action: 'Allow camera',
  },
  blocked: {
    title: 'Camera access is off',
    message:
      'To scan notebook pages, turn on the camera for Smart Rocketbook in Settings, then come back here.',
    action: 'Open settings',
  },
  restricted: {
    title: 'Camera access is restricted',
    message:
      'A restriction on this device, such as parental controls, is blocking the camera. The person who manages the device can change it.',
    action: null,
  },
} as const;

export function CameraPermissionNotice({
  reason,
  onRequestPermission,
}: CameraPermissionNoticeProps) {
  const [settingsFailed, setSettingsFailed] = useState(false);
  const { title, message, action } = COPY[reason];

  const openSettings = async () => {
    setSettingsFailed(false);
    try {
      await Linking.openSettings();
    } catch {
      setSettingsFailed(true);
    }
  };

  return (
    // Scrolls so that the button stays reachable at large text sizes.
    <ScrollView contentContainerStyle={styles.content} alwaysBounceVertical={false}>
      <ThemedText type="title" style={styles.title} accessibilityRole="header">
        {title}
      </ThemedText>
      <ThemedText style={styles.message}>{message}</ThemedText>

      {action && (
        <Pressable
          accessibilityRole="button"
          onPress={reason === 'blocked' ? openSettings : onRequestPermission}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
          <ThemedText style={styles.buttonLabel}>{action}</ThemedText>
        </Pressable>
      )}

      {settingsFailed && (
        <ThemedText style={styles.message} accessibilityLiveRegion="polite">
          Settings could not be opened. Open your phone&apos;s Settings app and find Smart
          Rocketbook there.
        </ThemedText>
      )}
    </ScrollView>
  );
}

// The Scan screen keeps the dark camera frame in both themes, so these colors are fixed.
const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    gap: Spacing.three,
    paddingHorizontal: PageMargin,
    paddingVertical: Spacing.six,
  },
  title: {
    color: Colors.dark.text,
  },
  message: {
    color: Colors.dark.textSecondary,
  },
  button: {
    alignSelf: 'flex-start',
    minHeight: 48,
    justifyContent: 'center',
    marginTop: Spacing.three,
    paddingHorizontal: Spacing.six,
    paddingVertical: Spacing.three,
    borderRadius: Radius.full,
    backgroundColor: Colors.light.roseSurface,
  },
  pressed: {
    opacity: 0.7,
  },
  buttonLabel: {
    ...Typography.titleMedium,
    color: Colors.light.onRoseSurface,
  },
});
