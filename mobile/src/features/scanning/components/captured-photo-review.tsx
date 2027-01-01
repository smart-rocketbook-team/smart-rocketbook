import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

type CapturedPhotoProps = {
  uri: string;
  hasFailed: boolean;
  onError: () => void;
};

/** The captured photo. It fills the Scan frame in place of the live camera. */
export function CapturedPhoto({ uri, hasFailed, onError }: CapturedPhotoProps) {
  if (hasFailed) {
    return (
      <View style={styles.message} accessibilityRole="alert" accessibilityLiveRegion="polite">
        <ThemedText style={styles.messageTitle}>The photo could not be shown</ThemedText>
        <ThemedText style={styles.messageText}>Retake the photo to try again.</ThemedText>
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      // Shows the whole photo, so the user can check that no part of the page is cut off.
      contentFit="contain"
      // Each capture has a new file name, so caching it in memory is enough.
      cachePolicy="memory"
      accessible
      accessibilityLabel="Captured photo"
      onError={onError}
      style={styles.photo}
    />
  );
}

type CapturedPhotoActionsProps = {
  onRetake: () => void;
  onContinue: () => void;
  isContinueDisabled: boolean;
};

/** Retake and Continue, shown below the photo in place of the shutter. */
export function CapturedPhotoActions({
  onRetake,
  onContinue,
  isContinueDisabled,
}: CapturedPhotoActionsProps) {
  return (
    <View style={styles.actions}>
      <Pressable
        accessibilityRole="button"
        accessibilityHint="Deletes this photo when you take a new one"
        onPress={onRetake}
        style={({ pressed }) => [styles.button, styles.retake, pressed && styles.pressed]}>
        <ThemedText style={[styles.label, styles.retakeLabel]}>Retake</ThemedText>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: isContinueDisabled }}
        disabled={isContinueDisabled}
        onPress={onContinue}
        style={({ pressed }) => [
          styles.button,
          styles.continue,
          isContinueDisabled && styles.disabled,
          pressed && styles.pressed,
        ]}>
        <ThemedText style={[styles.label, styles.continueLabel]}>Continue</ThemedText>
      </Pressable>
    </View>
  );
}

// The Scan screen keeps the dark camera frame in both themes, so these colors are fixed.
const styles = StyleSheet.create({
  photo: {
    flex: 1,
    backgroundColor: Colors.dark.surface,
  },
  message: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    padding: Spacing.six,
    backgroundColor: Colors.dark.surface,
  },
  messageTitle: {
    ...Typography.titleLarge,
    color: Colors.dark.text,
    textAlign: 'center',
  },
  messageText: {
    color: Colors.dark.textSecondary,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  button: {
    flex: 1,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  retake: {
    borderColor: Colors.dark.border,
    backgroundColor: Colors.dark.surface,
  },
  continue: {
    borderColor: Colors.light.roseSurface,
    backgroundColor: Colors.light.roseSurface,
  },
  disabled: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    ...Typography.titleMedium,
    textAlign: 'center',
  },
  retakeLabel: {
    color: Colors.dark.text,
  },
  continueLabel: {
    color: Colors.light.onRoseSurface,
  },
});
