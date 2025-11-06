// /src/components/ImageCompareSlider.tsx
import React, { useRef, useState } from 'react';
import { Animated, Dimensions, Image, PanResponder, StyleSheet, View } from 'react-native';

const { width } = Dimensions.get('window');

interface Props {
  before: string;
  after: string;
}

export default function ImageCompareSlider({ before, after }: Props) {
  const panX = useRef(new Animated.Value(width / 2)).current;
  const [dragX, setDragX] = useState(width / 2);

  const responder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        let newX = Math.max(0, Math.min(width, gestureState.moveX));
        panX.setValue(newX);
        setDragX(newX);
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      <Image source={{ uri: before }} style={styles.image} />
      <Animated.View
        style={[styles.overlay, { width: dragX }]}
        {...responder.panHandlers}
      >
        <Image source={{ uri: after }} style={styles.image} />
      </Animated.View>
      <View style={[styles.slider, { left: dragX - 15 }]} {...responder.panHandlers} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 300,
    overflow: 'hidden',
    borderRadius: 0,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    marginVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  overlay: {
    overflow: 'hidden',
  },
  slider: {
    position: 'absolute',
    top: 0,
    width: 30,
    height: '100%',
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderColor: '#2C6BED',
    borderWidth: 2,
  },
});
