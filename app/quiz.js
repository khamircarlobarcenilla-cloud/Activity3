import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { questions } from '../questions';

export default function Quiz() {
  const router = useRouter();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});

  if (!questions || questions.length === 0) {
    return (
      <View style={styles.container}>
        <Text>Error: Questions not found. Check your file path.</Text>
      </View>
    );
  }

  const question = questions[currentIdx];

  if (!question) {
    return (
      <View style={styles.container}>
        <Text>Loading question...</Text>
      </View>
    );
  }

  const handleSelect = (key) => {
    const currentSelection = userAnswers[question.id] || [];
    if (question.type === "checkbox") {
      const newSelection = currentSelection.includes(key)
        ? currentSelection.filter(item => item !== key)
        : [...currentSelection, key];
      setUserAnswers({ ...userAnswers, [question.id]: newSelection });
    } else {
      setUserAnswers({ ...userAnswers, [question.id]: key });
    }
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach(q => {
      const userAns = userAnswers[q.id];
      if (Array.isArray(q.answer)) {
        if (userAns && q.answer.every(v => userAns.includes(v)) && q.answer.length === userAns.length) score++;
      } else {
        if (userAns === q.answer) score++;
      }
    });
    router.replace({ pathname: '/results', params: { score, total: questions.length } });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.progress}>Question {currentIdx + 1} of {questions.length}</Text>
      <Text style={styles.questionText}>{question.question}</Text>

      {Object.entries(question.choices).map(([key, value]) => {
        const isSelected = Array.isArray(userAnswers[question.id]) 
          ? userAnswers[question.id].includes(key) 
          : userAnswers[question.id] === key;

        return (
          <TouchableOpacity 
            key={key} 
            style={[styles.choiceBtn, isSelected && styles.selectedBtn]} 
            onPress={() => handleSelect(key)}
          >
            <Text style={isSelected ? styles.selectedText : styles.choiceText}>{key}: {value}</Text>
          </TouchableOpacity>
        );
      })}

      <View style={styles.navRow}>
        <TouchableOpacity 
          disabled={currentIdx === 0} 
          onPress={() => setCurrentIdx(currentIdx - 1)}
          style={[styles.navBtn, currentIdx === 0 && { opacity: 0.3 }]}
        >
          <Text style={styles.navBtnText}>Previous</Text>
        </TouchableOpacity>

        {currentIdx < questions.length - 1 ? (
          <TouchableOpacity onPress={() => setCurrentIdx(currentIdx + 1)} style={styles.navBtn}>
            <Text style={styles.navBtnText}>Next</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={calculateScore} style={[styles.navBtn, styles.finishBtn]}>
            <Text style={styles.navBtnText}>Finish</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#f9f9f9', justifyContent: 'center' },
  progress: { fontSize: 14, color: '#888', marginBottom: 5 },
  questionText: { fontSize: 20, fontWeight: 'bold', marginBottom: 25, color: '#222' },
  choiceBtn: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginVertical: 6, borderWidth: 1, borderColor: '#eee' },
  selectedBtn: { backgroundColor: '#4A90E2', borderColor: '#4A90E2' },
  choiceText: { fontSize: 16, color: '#444' },
  selectedText: { fontSize: 16, color: '#fff', fontWeight: 'bold' },
  navRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 40 },
  navBtn: { backgroundColor: '#333', padding: 15, borderRadius: 10, width: '45%', alignItems: 'center' },
  finishBtn: { backgroundColor: '#28a745' },
  navBtnText: { color: '#fff', fontWeight: '600' }
});