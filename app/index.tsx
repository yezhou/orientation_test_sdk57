import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function IndexScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Expo SDK 57 orientation repro</Text>
      <Text style={styles.body}>
        Open the workspace screen, then open the video player, enter fullscreen,
        exit fullscreen, and go back.
      </Text>
      <Link href="/workspace/demo" asChild>
        <Pressable style={styles.primaryButton}>
          <Text style={styles.primaryText}>Open workspace</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 24,
    gap: 16,
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  body: {
    fontSize: 16,
    lineHeight: 23,
    color: '#4b5563',
  },
  primaryButton: {
    height: 52,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563eb',
  },
  primaryText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
});
