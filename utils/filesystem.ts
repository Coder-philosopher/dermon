// /src/utils/filesystem.ts
import * as FileSystem from 'expo-file-system/legacy';

const documentDirectory = FileSystem.documentDirectory || '';

export async function saveImage(tempUri: string) {
  const dest = `${documentDirectory}${Date.now()}.jpg`;
  await FileSystem.moveAsync({ from: tempUri, to: dest });
  return dest;
}

export async function deleteFile(uri: string) {
  const info = await FileSystem.getInfoAsync(uri);
  if (info.exists) await FileSystem.deleteAsync(uri);
}

export async function getAppFiles() {
  if (!documentDirectory) return [];
  const files = await FileSystem.readDirectoryAsync(documentDirectory);
  return files;
}
