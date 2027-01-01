import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type GestureResponderEvent,
} from 'react-native';
import Animated, { FadeOut, Keyframe } from 'react-native-reanimated';
import {
  Camera,
  type CameraDevice,
  type CameraPhotoOutput,
  type CameraRef,
} from 'react-native-vision-camera';

import { ThemedText } from '@/components/themed-text';
import { Colors, Motion, Radius, Spacing, Typography } from '@/constants/theme';
import { useBackCamera } from '@/features/scanning/hooks/use-back-camera';
import { useIsAppInBackground } from '@/features/scanning/hooks/use-is-app-in-background';

type TorchProps = {
  /** Whether the light should be on. Ignored on phones without one. */
  isTorchOn?: boolean;
  /** Tells the screen when the light can be used: the camera is running and the phone has one. */
  onTorchAvailableChange?: (isAvailable: boolean) => void;
  /** The light could not be turned on or off. */
  onTorchError?: () => void;
};

type CaptureProps = {
  /** Lets the capture code take photos with this camera, so the app never opens a second one. */
  photoOutput?: CameraPhotoOutput;
  /** True only while the live picture is showing. False while starting, paused, stopped or failed. */
  onReadyChange?: (isReady: boolean) => void;
};

export type CameraPreviewProps = TorchProps &
  CaptureProps & {
    /** Whether the camera should run. False while the Scan screen is not in view. */
    isActive: boolean;
  };

/**
 * The live back camera, with tap-to-focus and its loading and error states.
 *
 * It fills its parent, which sets the size and the rounded corners. Render it only after camera
 * permission is granted. It also stops by itself while the app is in the background.
 */
export function CameraPreview({ isActive, ...cameraProps }: CameraPreviewProps) {
  const isInBackground = useIsAppInBackground();
  const shouldRun = isActive && !isInBackground;

  const [hasFailed, setHasFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const retry = () => {
    setHasFailed(false);
    setAttempt((current) => current + 1);
  };

  // Coming back to the screen after a failure is a new chance to start the camera.
  const [wasRunning, setWasRunning] = useState(shouldRun);
  if (wasRunning !== shouldRun) {
    setWasRunning(shouldRun);
    if (shouldRun && hasFailed) {
      retry();
    }
  }

  return (
    <View style={styles.container}>
      {hasFailed ? (
        <CameraMessage
          title="The camera could not start"
          message="Another app may be using it, or it may be blocked in your phone’s settings. Check both, then try again."
          onRetry={retry}
        />
      ) : (
        // A new key starts again with a fresh camera session.
        <BackCamera
          key={attempt}
          {...cameraProps}
          shouldRun={shouldRun}
          onFail={() => setHasFailed(true)}
        />
      )}
    </View>
  );
}

type BackCameraProps = TorchProps &
  CaptureProps & {
    shouldRun: boolean;
    onFail: () => void;
  };

function BackCamera(props: BackCameraProps) {
  const camera = useBackCamera();
  const { onFail } = props;

  const couldNotSearch = camera.status === 'failed';
  useEffect(() => {
    if (couldNotSearch) {
      onFail();
    }
    // Reported once. `onFail` is a new function on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [couldNotSearch]);

  if (camera.status === 'found') {
    return <LiveCamera {...props} device={camera.device} />;
  }
  if (camera.status === 'missing') {
    return (
      <CameraMessage
        title="No back camera found"
        message="Scanning needs a device with a back camera."
      />
    );
  }
  return <CameraLoading />;
}

type FocusPoint = { id: number; x: number; y: number };

function LiveCamera({
  device,
  shouldRun,
  onFail,
  isTorchOn = false,
  onTorchAvailableChange,
  onTorchError,
  photoOutput,
  onReadyChange,
}: BackCameraProps & { device: CameraDevice }) {
  const camera = useRef<CameraRef>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isInterrupted, setIsInterrupted] = useState(false);
  const [focusPoint, setFocusPoint] = useState<FocusPoint | null>(null);

  const isReady = shouldRun && isStreaming && !isInterrupted;
  const isTorchAvailable = isReady && device.hasTorch;
  const canFocus = isReady && (device.supportsFocusMetering || device.supportsExposureMetering);

  useEffect(() => {
    onTorchAvailableChange?.(isTorchAvailable);
    return () => onTorchAvailableChange?.(false);
  }, [isTorchAvailable, onTorchAvailableChange]);

  // This component is replaced by a message when the camera fails, so the cleanup also reports it.
  useEffect(() => {
    onReadyChange?.(isReady);
    return () => onReadyChange?.(false);
  }, [isReady, onReadyChange]);

  const outputs = useMemo(() => (photoOutput ? [photoOutput] : []), [photoOutput]);

  // Set here instead of with the `torchMode` prop, which reports a light problem through the same
  // `onError` as a broken camera. Stopping the camera turns the light off by itself.
  useEffect(() => {
    if (!isTorchAvailable) {
      return;
    }
    let isOutdated = false;
    camera.current?.controller?.setTorchMode(isTorchOn ? 'on' : 'off').catch((error) => {
      // A quick second tap cancels the first request. That is not a problem.
      if (!isOutdated) {
        console.warn('Could not switch the light', error);
        onTorchError?.();
      }
    });
    return () => {
      isOutdated = true;
    };
  }, [isTorchAvailable, isTorchOn, onTorchError]);

  useEffect(() => {
    if (!focusPoint) {
      return;
    }
    const timer = setTimeout(() => setFocusPoint(null), FOCUS_RING_DURATION);
    return () => clearTimeout(timer);
  }, [focusPoint]);

  const focus = ({ nativeEvent }: GestureResponderEvent) => {
    const point = { x: nativeEvent.locationX, y: nativeEvent.locationY };
    setFocusPoint((previous) => ({ ...point, id: (previous?.id ?? 0) + 1 }));
    // Rejects when the camera finds nothing to focus on, or when another tap replaces this one.
    // Either way the camera goes back to focusing by itself.
    camera.current?.focusTo(point).catch(() => {});
  };

  return (
    <>
      <Camera
        ref={camera}
        style={StyleSheet.absoluteFill}
        device={device}
        outputs={outputs}
        isActive={shouldRun}
        resizeMode="cover"
        // The default Android view ignores the rounded corners of the frame.
        implementationMode="compatible"
        onPreviewStarted={() => {
          setIsStreaming(true);
          setIsInterrupted(false);
        }}
        onPreviewStopped={() => setIsStreaming(false)}
        onInterruptionStarted={() => setIsInterrupted(true)}
        onInterruptionEnded={() => setIsInterrupted(false)}
        onError={(error) => {
          console.warn('The camera stopped with an error', error);
          onFail();
        }}
      />

      {canFocus && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Camera preview"
          accessibilityHint="Focuses the camera"
          onPress={focus}
          style={StyleSheet.absoluteFill}>
          {focusPoint && (
            <Animated.View
              key={focusPoint.id}
              pointerEvents="none"
              entering={focusRingEntering}
              exiting={FadeOut.duration(Motion.surfaceExit)}
              style={[
                styles.focusRing,
                {
                  left: focusPoint.x - FOCUS_RING_SIZE / 2,
                  top: focusPoint.y - FOCUS_RING_SIZE / 2,
                },
              ]}
            />
          )}
        </Pressable>
      )}

      {/* Covers the last frame, which stays frozen in the view while the camera is stopped. */}
      {!isReady &&
        (!shouldRun ? (
          <View style={styles.cover} />
        ) : isInterrupted ? (
          <CameraMessage
            title="Camera paused"
            message="Another app may be using the camera. It starts again when the camera is free."
          />
        ) : (
          <CameraLoading />
        ))}
    </>
  );
}

function CameraLoading() {
  return (
    <View style={[styles.cover, styles.loading]} accessibilityLiveRegion="polite">
      <ActivityIndicator color={Colors.dark.text} />
      <ThemedText style={styles.message}>Starting camera</ThemedText>
    </View>
  );
}

type CameraMessageProps = {
  title: string;
  message: string;
  onRetry?: () => void;
};

function CameraMessage({ title, message, onRetry }: CameraMessageProps) {
  return (
    // Scrolls so that the button stays reachable at large text sizes.
    <ScrollView
      style={styles.cover}
      contentContainerStyle={styles.messageContent}
      alwaysBounceVertical={false}>
      <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.messageText}>
        <ThemedText style={styles.title}>{title}</ThemedText>
        <ThemedText style={styles.message}>{message}</ThemedText>
      </View>
      {onRetry && (
        <Pressable
          accessibilityRole="button"
          onPress={onRetry}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
          <ThemedText style={styles.buttonLabel}>Try again</ThemedText>
        </Pressable>
      )}
    </ScrollView>
  );
}

const FOCUS_RING_SIZE = 72;
const FOCUS_RING_DURATION = 900;

// Skipped when the device asks for reduced motion. The ring then appears without moving.
const focusRingEntering = new Keyframe({
  from: { opacity: 0, transform: [{ scale: 1.3 }] },
  to: { opacity: 1, transform: [{ scale: 1 }] },
}).duration(Motion.surfaceEnter);

// The camera frame stays dark in both themes, so these colors are fixed.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.surface,
  },
  cover: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Colors.dark.surface,
  },
  loading: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
  },
  messageContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.five,
    padding: Spacing.six,
  },
  messageText: {
    gap: Spacing.two,
  },
  title: {
    ...Typography.titleLarge,
    color: Colors.dark.text,
    textAlign: 'center',
  },
  message: {
    color: Colors.dark.textSecondary,
    textAlign: 'center',
  },
  button: {
    minHeight: 48,
    justifyContent: 'center',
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
  focusRing: {
    position: 'absolute',
    width: FOCUS_RING_SIZE,
    height: FOCUS_RING_SIZE,
    borderRadius: Radius.full,
    borderWidth: 2,
    borderColor: Colors.light.roseSurface,
  },
});
