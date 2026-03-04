import { useContext, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// MUST go up two levels to find QuizContext at the root
import { QuizContext } from '../../QuizContext';

export default function QuizSettings() {
  const context = useContext(QuizContext);

  // Safety check to prevent the '$$typeof' crash
  if (!context) {
    return (
      <View style={styles.container}>
        <Text>Error: Context not found. Check QuizContext.js location.</Text>
      </View>
    );
  }

  const { quizData, setQuizData, timerValue, setTimerValue } = context;
  const [newQuestion, setNewQuestion] = useState('');

  const addQuestion = () => {
    if (!newQuestion) return;
    const newItem = {
      id: Date.now(),
      question: newQuestion,
      choices: { A: "Default Choice 1", B: "Default Choice 2" },
      answer: "A"
    };
    setQuizData([...quizData, newItem]);
    setNewQuestion('');
  };

  const deleteQuestion = (id) => {
    setQuizData(quizData.filter(q => q.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Set Quiz Timer (Seconds):</Text>
      <TextInput 
        style={styles.input} 
        keyboardType="numeric" 
        value={timerValue.toString()} 
        onChangeText={(val) => setTimerValue(parseInt(val) || 0)} 
      />

      <View style={styles.divider} />

      <Text style={styles.label}>Add New Question:</Text>
      <View style={styles.addBox}>
        <TextInput 
          placeholder="Enter question text..." 
          style={styles.input} 
          value={newQuestion} 
          onChangeText={setNewQuestion} 
        />
        <Button title="Add to List" onPress={addQuestion} color="#4A90E2" />
      </View>

      <Text style={styles.label}>Current Quiz Items:</Text>
      <FlatList 
        data={quizData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.itemText}>{item.question}</Text>
            <TouchableOpacity onPress={() => deleteQuestion(item.id)}>
              <Text style={styles.deleteLink}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  label: { fontSize: 16, fontWeight: 'bold', marginBottom: 5, color: '#333' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 8, marginBottom: 10 },
  addBox: { marginBottom: 25 },
  listItem: { 
    flexDirection: 'row', 
    padding: 15, 
    backgroundColor: '#f9f9f9', 
    marginBottom: 8, 
    borderRadius: 8, 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee'
  },
  itemText: { flex: 1, fontSize: 14, color: '#444' },
  deleteLink: { color: '#FF3B30', fontWeight: 'bold', marginLeft: 10 },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 20 }
});