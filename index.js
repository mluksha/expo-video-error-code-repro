import { registerRootComponent } from 'expo';
import { createVideoPlayer } from 'expo-video';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

const SOURCES = {
  unknownHost: 'https://nonexistent.invalid/video.mp4',
  refused: 'http://127.0.0.1:9/video.mp4',
};

function App() {
  const [errors, setErrors] = useState({});
  useEffect(() => {
    const players = Object.entries(SOURCES).map(([name, uri]) => {
      const player = createVideoPlayer(null);
      player.addListener('statusChange', ({ status, error }) => {
        if (status === 'error') setErrors((e) => ({ ...e, [name]: error }));
      });
      player.replaceAsync(uri);
      return player;
    });
    return () => players.forEach((p) => p.release());
  }, []);
  return (
    <View style={{ paddingTop: 90, padding: 20, backgroundColor: 'white', flex: 1 }}>
      {Object.entries(errors).map(([name, error]) => (
        <Text key={name} style={{ fontSize: 16, marginBottom: 20 }}>
          {name + ' ' + JSON.stringify(error)}
        </Text>
      ))}
    </View>
  );
}
registerRootComponent(App);
