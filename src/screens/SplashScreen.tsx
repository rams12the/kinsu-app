import { useEffect, useRef } from 'react';

import {
  View,
  Text,
  Image,
  Animated,
  StyleSheet,
  Easing,
} from 'react-native';

export default function SplashScreen() {

  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 1250,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });

    animation.start();

    return () => animation.stop();
  }, [progress]);

  const rotation = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['-90deg', '0deg'],
  });

  const scale = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0.65, 1],
  });

  return (
    <View style={styles.container}>

      <Image
        source={require('../../assets/images/fondo.png')}
        style={styles.background}
        resizeMode="cover"
      />

      <Animated.View
        style={[
          styles.content,
          { opacity: progress },
        ]}
      >

        <Animated.Image
          source={require('../../assets/images/logo.png')}
          style={[
            styles.logo,
            {
              transform: [
                { rotate: rotation },
                { scale },
              ],
            },
          ]}
          resizeMode="contain"
        />

        <Text style={styles.brand}>kinsu</Text>

      </Animated.View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
    justifyContent: 'center',
    alignItems: 'center',
  },

  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: 0.35,
  },

  content: {
    alignItems: 'center',
  },

  logo: {
    width: 120,
    height: 120,
  },

  brand: {
    fontFamily: 'InstrumentSerif_400Regular_Italic',
    fontSize: 32,
    color: '#F2F2F2',
    marginTop: -8,
  },
});