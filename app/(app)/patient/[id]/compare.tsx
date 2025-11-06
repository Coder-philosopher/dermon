// /src/app/(app)/patient/[id]/compare.tsx
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import ImageCompareSlider from '../../../../components/ImageCompareSlider';
import { queries } from '../../../../db/queries';
import { Image as ImageType } from '../../../../types/domain';

export default function CompareImages() {
  const { id } = useLocalSearchParams();
  const [images, setImages] = useState<ImageType[]>([]);

  useEffect(() => {
    const loadImages = async () => {
      const patientImages = await queries.getLatestImagesByPatientId(Number(id), 2);
      setImages(patientImages);
    };
    loadImages();
  }, [id]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Before vs After</Text>
      {images.length < 2 ? (
        <Text style={styles.emptyText}>Not enough images to compare. Need at least 2 images.</Text>
      ) : (
        <ImageCompareSlider before={images[1].fileUri} after={images[0].fileUri} />
      )}

      <View style={styles.analysisBox}>
        <Text style={styles.subtitle}>Mock Analysis (AI Placeholder)</Text>
        <Text>Lesion change: -18%</Text>
        <Text>Redness reduction: 14%</Text>
        <Text>Confidence: 92%</Text>
        <Text style={{ marginTop: 6, color: '#666' }}>
          (This section will display real ML analysis later.)
        </Text>
      </View>
      <Button 
        mode="contained" 
        style={styles.reportButton}
        contentStyle={styles.buttonContent}
      >
        Generate Comparison Report
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20,
    backgroundColor: '#FFFFFF',
    paddingBottom: 100,
  },
  title: { 
    fontSize: 28, 
    fontWeight: '700', 
    marginBottom: 24,
    color: '#1A1A1A',
    borderBottomWidth: 3,
    borderBottomColor: '#2C6BED',
    paddingBottom: 12,
  },
  emptyText: { 
    color: '#666', 
    textAlign: 'center', 
    marginVertical: 40,
    fontSize: 16,
    fontWeight: '500',
  },
  analysisBox: {
    borderWidth: 2,
    borderColor: '#E0E0E0',
    padding: 20,
    borderRadius: 0,
    backgroundColor: '#FFFFFF',
    marginTop: 24,
    marginBottom: 20,
  },
  subtitle: { 
    fontWeight: '700', 
    marginBottom: 12,
    fontSize: 18,
    color: '#1A1A1A',
    borderBottomWidth: 2,
    borderBottomColor: '#E3F2FD',
    paddingBottom: 8,
  },
  reportButton: {
    marginTop: 8,
    borderRadius: 0,
    borderWidth: 2,
    borderColor: '#1976D2',
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
