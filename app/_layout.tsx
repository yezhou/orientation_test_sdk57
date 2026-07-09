import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#ffffff' },
        headerTitleStyle: { color: '#111827' },
        headerTintColor: '#111827',
      }}>
      <Stack.Screen name="index" options={{ title: 'Files' }} />
      <Stack.Screen name="workspace/[id]" options={{ title: 'Workspace' }} />
      <Stack.Screen name="video" options={{ title: 'Video player' }} />
    </Stack>
  );
}
