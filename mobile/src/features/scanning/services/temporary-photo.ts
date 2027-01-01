import { Directory, File, Paths } from 'expo-file-system';

// Captured photos wait here until the user continues or retakes. The folder is in the cache, so the
// system may also clear it, and it is emptied whenever Scan opens or closes.
const CAPTURE_DIRECTORY = new Directory(Paths.cache, 'scan-capture');

function toFileUri(path: string) {
  // VisionCamera returns a plain path. Expo FileSystem and expo-image need a file:// URI.
  return path.startsWith('file://') ? path : `file://${path}`;
}

/**
 * Moves a JPEG that the camera wrote to its own temporary folder into ours, so that the app decides
 * when it is deleted. Returns the new file:// URI.
 */
export async function saveTemporaryPhoto(cameraFilePath: string): Promise<string> {
  const source = new File(toFileUri(cameraFilePath));
  try {
    CAPTURE_DIRECTORY.create({ intermediates: true, idempotent: true });
    const destination = new File(CAPTURE_DIRECTORY, `capture-${Date.now()}.jpg`);
    await source.move(destination);
    // `move` points `source` at the new location.
    return source.uri;
  } catch (error) {
    // Do not leave the camera's copy behind when it cannot be moved.
    deleteTemporaryPhoto(source.uri);
    throw error;
  }
}

/** Deletes one captured photo. A failure is only logged: the folder is emptied again later. */
export function deleteTemporaryPhoto(uri: string) {
  try {
    const file = new File(uri);
    if (file.exists) {
      file.delete();
    }
  } catch (error) {
    console.warn('Could not delete a temporary photo', error);
  }
}

/** Deletes every captured photo, including any left behind if the app closed during a scan. */
export function clearTemporaryPhotos() {
  try {
    if (CAPTURE_DIRECTORY.exists) {
      CAPTURE_DIRECTORY.delete();
    }
  } catch (error) {
    console.warn('Could not clear temporary photos', error);
  }
}
