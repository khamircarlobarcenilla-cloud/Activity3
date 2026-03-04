import { useRouter } from 'expo-router';
import { useContext, useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { QuizContext } from '../../QuizContext.js';

export default function PreviewQuiz() {
  const context = useContext(QuizContext);
  
  if (!context) {
    return <Text>Loading Context...</Text>;
  }
  
  const { quizData, timerValue } = context;
  const router = useRouter();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(timerValue);

  useEffect(() => {
    setTimeLeft(timerValue); 
  }, [timerValue]);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) {
      Alert.alert("Time's Up!", "Your quiz is being submitted automatically.");
      calculateScore();
    }
  }, [timeLeft]);

  const calculateScore = () => {
    let score = 0;
    quizData.forEach(q => {
      const userAns = userAnswers[q.id];
      if (userAns === q.answer) score++;
    });
    router.push({ pathname: '/results', params: { score, total: quizData.length } });
  };

  const question = quizData[currentIdx];
  if (!question) return <Text>No questions available.</Text>;

  return (
    <View style={styles.container}>
      <View style={styles.timerHeader}>
        <Text style={styles.timerText}>Time Remaining: {timeLeft}s</Text>
      </View>
      
      <Text style={styles.questionText}>{question.question}</Text>
      {Object.entries(question.choices).map(([key, value]) => (
        <TouchableOpacity 
          key={key} 
          style={[styles.choiceBtn, userAnswers[question.id] === key && styles.selectedBtn]} 
          onPress={() => setUserAnswers({ ...userAnswers, [question.id]: key })}
        >
          <Text>{value}</Text>
        </TouchableOpacity>
      ))}

      <View style={styles.navRow}>
        <TouchableOpacity disabled={currentIdx === 0} onPress={() => setCurrentIdx(currentIdx - 1)} style={styles.navBtn}>
          <Text style={{color: 'white'}}>Previous</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => currentIdx < quizData.length - 1 ? setCurrentIdx(currentIdx + 1) : calculateScore()} 
          style={[styles.navBtn, currentIdx === quizData.length - 1 && {backgroundColor: 'green'}]}
        >
          <Text style={{color: 'white'}}>{currentIdx < quizData.length - 1 ? "Next" : "Finish"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  timerHeader: { padding: 10, backgroundColor: '#ffeded', borderRadius: 10, alignItems: 'center', marginBottom: 20 },
  timerText: { color: 'red', fontWeight: 'bold', fontSize: 18 },
  questionText: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  choiceBtn: { padding: 15, borderWidth: 1, borderColor: '#ccc', borderRadius: 10, marginVertical: 5 },
  selectedBtn: { backgroundColor: '#d1e7ff', borderColor: '#4A90E2' },
  navRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30 },
  navBtn: { backgroundColor: '#333', padding: 15, borderRadius: 10, width: '45%', alignItems: 'center' }
});