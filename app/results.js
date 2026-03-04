import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Results() {
  const { score, total } = useLocalSearchParams();
  const router = useRouter();
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const checkHighScore = async () => {
      const saved = await AsyncStorage.getItem('highScore');
      const currentHigh = saved ? parseInt(saved) : 0;
      const currentScore = parseInt(score);

      if (currentScore > currentHigh) {
        await AsyncStorage.setItem('highScore', currentScore.toString());
        setHighScore(currentScore);
      } else {
        setHighScore(currentHigh);
      }
    };
    checkHighScore();
  }, [score]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quiz Over!</Text>
      
      <View style={styles.card}>
        <Text style={styles.label}>Your Current Score</Text>
        <Text style={styles.score}>{score} / {total}</Text>
      </View>

      <Text style={styles.highScoreLabel}>Best Ever: {highScore}</Text>

      <TouchableOpacity style={styles.btn} onPress={() => router.replace('/')}>
        <Text style={styles.btnText}>Try Again</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 36, fontWeight: '900', color: '#333', marginBottom: 30 },
  card: { width: '100%', backgroundColor: '#f0f7ff', padding: 40, borderRadius: 25, alignItems: 'center', marginBottom: 20 },
  label: { fontSize: 18, color: '#555' },
  score: { fontSize: 60, fontWeight: 'bold', color: '#4A90E2' },
  highScoreLabel: { fontSize: 18, color: '#888', marginBottom: 40 },
  btn: { backgroundColor: '#333', paddingVertical: 18, paddingHorizontal: 50, borderRadius: 15 },
  btnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});