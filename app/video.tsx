import { useEvent } from 'expo';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { VideoView, useVideoPlayer } from 'expo-video';

const videoSource =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

export default function VideoScreen() {
  const videoRef = useRef<VideoView>(null);
  const [fullscreenLog, setFullscreenLog] = useState('Not entered');

  const player = useVideoPlayer(videoSource, (instance) => {
    instance.loop = true;
    instance.play();
  });
  const { isPlaying } = useEvent(player, 'playingChange', {
    isPlaying: player.playing,
  });

  const togglePlayback = () => {
    if (player.playing) {
      player.pause();
    } else {
      player.play();
    }
  };

  const enterFullscreen = async () => {
    setFullscreenLog('Calling enterFullscreen()');
    await videoRef.current?.enterFullscreen();
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>expo-video fullscreen</Text>
      <Text style={styles.body}>
        Use fullscreen, exit with native controls, then press Back to return to
        Workspace. If the bug reproduces, Workspace content taps stop updating.
      </Text>

      <VideoView
        ref={videoRef}
        player={player}
        style={styles.video}
        nativeControls
        contentFit="contain"
        surfaceType="textureView"
        fullscreenOptions={{ enable: true, orientation: 'landscape' }}
        onFullscreenEnter={() => setFullscreenLog('Entered fullscreen')}
        onFullscreenExit={() => setFullscreenLog('Exited fullscreen')}
      />

      <Text style={styles.status}>Playing: {isPlaying ? 'yes' : 'no'}</Text>
      <Text style={styles.status}>Fullscreen: {fullscreenLog}</Text>

      <View style={styles.actions}>
        <Pressable style={styles.button} onPress={enterFullscreen}>
          <Text style={styles.buttonText}>Enter fullscreen</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={togglePlayback}>
          <Text style={styles.secondaryText}>{isPlaying ? 'Pause' : 'Play'}</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={() => router.back()}>
          <Text style={styles.secondaryText}>Back to workspace</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
    gap: 14,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4b5563',
  },
  video: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 8,
    backgroundColor: '#000000',
  },
  status: {
    fontSize: 14,
    color: '#374151',
  },
  actions: {
    gap: 10,
  },
  button: {
    height: 50,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563eb',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  secondaryButton: {
    height: 46,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#9ca3af',
    backgroundColor: '#ffffff',
  },
  secondaryText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
});
