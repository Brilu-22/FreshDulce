// app/index.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

export default function BreathingScreen() {
  const [status, setStatus] = useState('Hold');
  const scale = useSharedValue(1);

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      // A simple threshold to trigger inhale/exhale
      if (event.translationY < -50 && status !== 'Inhale') {
        setStatus('Inhale');
        scale.value = withSpring(1.5); // Grow the circle
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } else if (event.translationY > 50 && status !== 'Exhale') {
        setStatus('Exhale');
        scale.value = withSpring(1); // Shrink the circle
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    })
    .onEnd(() => {
      setStatus('Hold'); // Reset status when gesture ends
    });

  const animatedCircleStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' }}>
      <GestureDetector gesture={panGesture}>
        <View style={{ flex: 1, width: '100%', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#222', fontSize: 18, position: 'absolute', top: 160, paddingHorizontal: 32, textAlign: 'center' }}>
            Swipe up to inhale, swipe down to exhale.
          </Text>
          <Animated.View
            style={[styles.circle, animatedCircleStyle, { backgroundColor: '#3498db' }]}
          />
          <Text style={{ color: '#222', fontSize: 24, position: 'absolute', bottom: 80, fontWeight: '600' }}>
            {status}
          </Text>
        </View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    height: 150,
    width: 150,
    borderRadius: 75,
  },
});