import { useEffect, useRef, useState } from 'react';
import { usePhotoOutput } from 'react-native-vision-camera';

import {
  clearTemporaryPhotos,
  deleteTemporaryPhoto,
  saveTemporaryPhoto,
} from '@/features/scanning/services/temporary-photo';

/**
 * Takes one photo at a time with the camera that `CameraPreview` already runs, and keeps it as a
 * temporary JPEG for review.
 *
 * Pass `photoOutput` to `CameraPreview`. While the user retakes, the previous photo is kept until
 * the new one is saved, so a failed capture never loses it. Every photo is deleted when the Scan
 * screen closes.
 */
export function usePhotoCapture() {
  const photoOutput = usePhotoOutput({ containerFormat: 'jpeg' });

  /** The photo under review. Null while the live camera is shown. */
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  /** The last photo, kept during a retake until a new one replaces it. */
  const [previousPhotoUri, setPreviousPhotoUri] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [hasCaptureFailed, setHasCaptureFailed] = useState(false);

  // State updates are not immediate, so a ref blocks a second tap during the same render.
  const isCapturingRef = useRef(false);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    // Removes photos left behind if the app closed during an earlier scan.
    clearTemporaryPhotos();
    return () => {
      isMountedRef.current = false;
      clearTemporaryPhotos();
    };
  }, []);

  const capture = async () => {
    if (isCapturingRef.current) {
      return;
    }
    isCapturingRef.current = true;
    setIsCapturing(true);
    setHasCaptureFailed(false);

    try {
      const { filePath } = await photoOutput.capturePhotoToFile({ flashMode: 'off' }, {});
      const uri = await saveTemporaryPhoto(filePath);

      // The screen closed while the photo was being saved, so nobody will review it.
      if (!isMountedRef.current) {
        deleteTemporaryPhoto(uri);
        return;
      }
      if (previousPhotoUri) {
        deleteTemporaryPhoto(previousPhotoUri);
        setPreviousPhotoUri(null);
      }
      setPhotoUri(uri);
    } catch (error) {
      console.warn('Could not take a photo', error);
      if (isMountedRef.current) {
        setHasCaptureFailed(true);
      }
    } finally {
      isCapturingRef.current = false;
      if (isMountedRef.current) {
        setIsCapturing(false);
      }
    }
  };

  /** Goes back to the live camera. The current photo stays until a new one is taken. */
  const retake = () => {
    if (!photoUri) {
      return;
    }
    setPreviousPhotoUri(photoUri);
    setPhotoUri(null);
    setHasCaptureFailed(false);
  };

  /** Shows the previous photo again after a retake, for example when the new capture failed. */
  const restorePreviousPhoto = () => {
    if (!previousPhotoUri) {
      return;
    }
    setPhotoUri(previousPhotoUri);
    setPreviousPhotoUri(null);
    setHasCaptureFailed(false);
  };

  return {
    photoOutput,
    photoUri,
    hasPreviousPhoto: previousPhotoUri !== null,
    isCapturing,
    hasCaptureFailed,
    capture,
    retake,
    restorePreviousPhoto,
  };
}
