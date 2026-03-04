import { Stack } from 'expo-router';
import { QuizProvider } from '../QuizContext';

export default function RootLayout() {
  return (
    <QuizProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="results" options={{ title: 'Results' }} />
      </Stack>
    </QuizProvider>
  );
}