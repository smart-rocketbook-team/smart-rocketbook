import { useEffect, useState } from 'react';
import { getCameraDevice, VisionCamera, type CameraDevice } from 'react-native-vision-camera';

type BackCamera =
  | { status: 'loading' }
  | { status: 'missing' }
  | { status: 'failed' }
  | { status: 'found'; device: CameraDevice };

/**
 * Finds the phone's main back camera.
 *
 * VisionCamera's own `useCameraDevice` returns `undefined` both while it is still looking and when
 * there is no camera, so it cannot tell a loading state from an error.
 */
export function useBackCamera(): BackCamera {
  const [camera, setCamera] = useState<BackCamera>({ status: 'loading' });

  useEffect(() => {
    let isCanceled = false;

    async function findCamera() {
      let result: BackCamera;
      try {
        const device = getCameraDevice(await VisionCamera.createDeviceFactory(), 'back');
        result = device ? { status: 'found', device } : { status: 'missing' };
      } catch (error) {
        console.warn('Could not list the cameras', error);
        result = { status: 'failed' };
      }
      if (!isCanceled) {
        setCamera(result);
      }
    }
    findCamera();

    return () => {
      isCanceled = true;
    };
  }, []);

  return camera;
}
