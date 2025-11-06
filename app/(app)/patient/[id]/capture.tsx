// /src/app/(app)/patient/[id]/capture.tsx
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as FileSystem from 'expo-file-system/legacy';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from 'react-native-paper';
import { queries } from '../../../../db/queries';

export default function CaptureImage() {
  const { id } = useLocalSearchParams();
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [capturedUri, setCapturedUri] = useState<string | null>(null);

  useEffect(() => {
    if (!permission?.granted) requestPermission();
  }, [permission]);

  const handleCapture = async () => {
    if (!cameraRef.current) return;
    const photo = await cameraRef.current.takePictureAsync({ quality: 0.7 });
    const dest = `${FileSystem.documentDirectory}${Date.now()}.jpg`;
    await FileSystem.moveAsync({ from: photo.uri, to: dest });
    setCapturedUri(dest);
  };

  const handleSave = async () => {
    if (!capturedUri) return;
    
    try {
      const visitId = await queries.createVisit(Number(id), new Date().toISOString());
      await queries.createImage(visitId, capturedUri, 'baseline');
      Alert.alert('Saved', 'Image and visit saved locally');
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to save image');
      console.error(error);
    }
  };

  if (!permission?.granted) {
    return (
      <View style={styles.center}>
        <Text>No camera permission. Please allow access.</Text>
        <Button onPress={requestPermission}>Grant Permission</Button>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {!capturedUri ? (
        <CameraView ref={cameraRef} style={{ flex: 1 }} />
      ) : (
        <Image source={{ uri: capturedUri }} style={{ flex: 1 }} />
      )}

      <View style={styles.controls}>
        {!capturedUri ? (
          <TouchableOpacity style={styles.captureBtn} onPress={handleCapture} />
        ) : (
          <>
            <Button 
              mode="outlined" 
              onPress={() => setCapturedUri(null)}
              style={styles.actionButton}
              contentStyle={styles.buttonContent}
            >
              Retake
            </Button>
            <Button 
              mode="contained" 
              onPress={handleSave}
              style={styles.actionButton}
              contentStyle={styles.buttonContent}
            >
              Save
            </Button>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  controls: {
    position: 'absolute',
    bottom: 100,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    paddingHorizontal: 20,
  },
  captureBtn: {
    width: 80,
    height: 80,
    borderRadius: 0,
    borderWidth: 4,
    borderColor: '#2C6BED',
    backgroundColor: '#FFFFFF',
  },
  actionButton: {
    borderRadius: 0,
    borderWidth: 2,
    borderColor: '#1976D2',
    minWidth: 120,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
