import { router, useIsFocused } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Storage from 'expo-sqlite/kv-store';
import { SymbolView } from 'expo-symbols';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCameraPermission } from 'react-native-vision-camera';

import { ThemedText } from '@/components/themed-text';
import { Colors, Motion, PageMargin, Radius, Spacing, Typography } from '@/constants/theme';
import {
  CameraPermissionNotice,
  type CameraPermissionNoticeReason,
} from '@/features/scanning/components/camera-permission-notice';
import { CameraPreview } from '@/features/scanning/components/camera-preview';
import {
  CapturedPhoto,
  CapturedPhotoActions,
} from '@/features/scanning/components/captured-photo-review';
import { ShutterButton } from '@/features/scanning/components/shutter-button';
import { TorchButton } from '@/features/scanning/components/torch-button';
import { usePhotoCapture } from '@/features/scanning/hooks/use-photo-capture';

const NOTICE_REASON = {
  'not-determined': 'requestable',
  denied: 'blocked',
  restricted: 'restricted',
} as const satisfies Record<string, CameraPermissionNoticeReason>;

// Android stops showing its dialog after a second denial, so the screen asks by itself only the
// first time it is ever opened. After that, the user decides with the button.
const HAS_ASKED_KEY = 'scan.hasAskedForCamera';

function closeScan() {
  // There is nothing to go back to when the screen is opened from a link.
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace('/');
  }
}

export function ScanScreen() {
  const isFocused = useIsFocused();
  // The hook also re-reads the status whenever the app returns to the foreground,
  // which covers coming back from Settings.
  const { status, canRequestPermission, requestPermission } = useCameraPermission();

  const [isTorchAvailable, setIsTorchAvailable] = useState(false);
  const [isTorchOn, setIsTorchOn] = useState(false);

  const handleTorchAvailableChange = useCallback((isAvailable: boolean) => {
    setIsTorchAvailable(isAvailable);
    if (!isAvailable) {
      // The light goes off with the camera. It stays off until the user asks for it again.
      setIsTorchOn(false);
    }
  }, []);
  const handleTorchError = useCallback(() => setIsTorchOn(false), []);

  // The shutter works only while the live picture is showing.
  const [isCameraReady, setIsCameraReady] = useState(false);
  const photoCapture = usePhotoCapture();
  const { photoUri } = photoCapture;
  const isReviewing = photoUri !== null;
  // Stored by URI, so a new photo starts without the error of the previous one.
  const [unshownPhotoUri, setUnshownPhotoUri] = useState<string | null>(null);
  const hasPhotoFailedToShow = isReviewing && unshownPhotoUri === photoUri;

  useEffect(() => {
    if (photoUri) {
      AccessibilityInfo.announceForAccessibility('Photo taken. Retake it or continue.');
    }
  }, [photoUri]);

  // A short white flash confirms the tap. With reduced motion, Reanimated skips it by default.
  const flashOpacity = useSharedValue(0);
  const flashStyle = useAnimatedStyle(() => ({ opacity: flashOpacity.get() }));

  const takePhoto = () => {
    flashOpacity.set(
      withSequence(
        withTiming(0.85, { duration: 0 }),
        withTiming(0, { duration: Motion.surfaceEnter }),
      ),
    );
    photoCapture.capture();
  };

  // Nothing is saved permanently yet. The temporary photo is deleted when Scan closes.
  const continueToHome = () => router.dismissTo('/');

  const isRequesting = useRef(false);

  const askForCamera = async () => {
    // Two overlapping requests can make Android report a permanent denial by mistake.
    if (isRequesting.current) {
      return;
    }
    isRequesting.current = true;
    try {
      await requestPermission();
    } catch (error) {
      // The notice stays on screen, so the user can try again.
      console.warn('Camera permission request failed', error);
    }
    isRequesting.current = false;
  };

  useEffect(() => {
    async function askOnFirstVisit() {
      try {
        if (!canRequestPermission || (await Storage.getItem(HAS_ASKED_KEY))) {
          return;
        }
        await Storage.setItem(HAS_ASKED_KEY, 'true');
      } catch (error) {
        // Without the saved flag we cannot tell if this is the first visit, so leave it to the button.
        console.warn('Could not read whether the camera was requested before', error);
        return;
      }
      await askForCamera();
    }
    askOnFirstVisit();
    // Only on opening the screen. Later requests come from the button.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close scan"
          onPress={closeScan}
          style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}>
          <SymbolView
            name={{ ios: 'xmark', android: 'close', web: 'close' }}
            size={20}
            tintColor={Colors.dark.text}
          />
        </Pressable>
        <ThemedText style={styles.title} accessibilityRole="header" numberOfLines={1}>
          Scan pages
        </ThemedText>
        {/* Same width as the close button, to keep the title centered. */}
        <View style={styles.headerSide}>
          {isTorchAvailable && (
            <TorchButton isOn={isTorchOn} onToggle={() => setIsTorchOn((isOn) => !isOn)} />
          )}
        </View>
      </View>

      {status === 'authorized' ? (
        <>
          <View style={styles.previewArea}>
            <View style={styles.previewFrame}>
              {/* Stays mounted during review, but paused, so Retake resumes it quickly. */}
              <CameraPreview
                isActive={isFocused && !isReviewing}
                isTorchOn={isTorchOn}
                onTorchAvailableChange={handleTorchAvailableChange}
                onTorchError={handleTorchError}
                photoOutput={photoCapture.photoOutput}
                onReadyChange={setIsCameraReady}
              />
              {isReviewing && (
                <View style={StyleSheet.absoluteFill}>
                  <CapturedPhoto
                    uri={photoUri}
                    hasFailed={hasPhotoFailedToShow}
                    onError={() => setUnshownPhotoUri(photoUri)}
                  />
                </View>
              )}
              <Animated.View
                pointerEvents="none"
                importantForAccessibility="no-hide-descendants"
                style={[styles.flash, flashStyle]}
              />
            </View>
          </View>

          <View style={styles.controls}>
            {isReviewing ? (
              <View style={styles.reviewActions}>
                <CapturedPhotoActions
                  onRetake={photoCapture.retake}
                  onContinue={continueToHome}
                  isContinueDisabled={hasPhotoFailedToShow}
                />
              </View>
            ) : (
              <>
                {photoCapture.hasCaptureFailed && (
                  <ThemedText
                    accessibilityRole="alert"
                    accessibilityLiveRegion="polite"
                    style={styles.captureError}>
                    {photoCapture.hasPreviousPhoto
                      ? 'The photo could not be taken. Your previous photo is kept.'
                      : 'The photo could not be taken. Try again.'}
                  </ThemedText>
                )}
                <ShutterButton
                  onPress={takePhoto}
                  isDisabled={!isCameraReady}
                  isCapturing={photoCapture.isCapturing}
                />
                {photoCapture.hasPreviousPhoto && (
                  <Pressable
                    accessibilityRole="button"
                    disabled={photoCapture.isCapturing}
                    onPress={photoCapture.restorePreviousPhoto}
                    style={({ pressed }) => [styles.textButton, pressed && styles.pressed]}>
                    <ThemedText style={styles.textButtonLabel}>Back to previous photo</ThemedText>
                  </Pressable>
                )}
              </>
            )}
          </View>
        </>
      ) : (
        <CameraPermissionNotice
          reason={NOTICE_REASON[status]}
          onRequestPermission={askForCamera}
        />
      )}
    </SafeAreaView>
  );
}

const HEADER_BUTTON_SIZE = 48;

// The camera frame stays dark in both themes, so these colors are fixed.
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.dark.cameraFrame,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: PageMargin,
    paddingVertical: Spacing.three,
  },
  headerSide: {
    width: HEADER_BUTTON_SIZE,
  },
  closeButton: {
    width: HEADER_BUTTON_SIZE,
    height: HEADER_BUTTON_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    backgroundColor: Colors.dark.surface,
  },
  pressed: {
    opacity: 0.7,
  },
  title: {
    ...Typography.titleMedium,
    flex: 1,
    color: Colors.dark.text,
    textAlign: 'center',
  },
  previewArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: PageMargin,
  },
  previewFrame: {
    width: '100%',
    maxHeight: '100%',
    aspectRatio: 3 / 4,
    overflow: 'hidden',
    borderRadius: Radius.medium,
    borderWidth: 2,
    borderColor: Colors.light.roseSurface,
  },
  controls: {
    minHeight: 120,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
    paddingHorizontal: PageMargin,
    paddingVertical: Spacing.four,
  },
  reviewActions: {
    alignSelf: 'stretch',
  },
  flash: {
    ...StyleSheet.absoluteFill,
    opacity: 0,
    backgroundColor: Colors.light.background,
  },
  captureError: {
    color: Colors.dark.text,
    textAlign: 'center',
  },
  textButton: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
  },
  textButtonLabel: {
    ...Typography.labelLarge,
    color: Colors.light.roseSurface,
    textAlign: 'center',
  },
});
