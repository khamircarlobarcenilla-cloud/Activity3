import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#4A90E2' }}>
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: 'Preview Quiz',
          tabBarIcon: ({ color }) => <Ionicons name="play" size={28} color={color} />,
        }} 
      />
      <Tabs.Screen 
        name="settings" 
        options={{ 
          title: 'Quiz Settings',
          tabBarIcon: ({ color }) => <Ionicons name="settings" size={28} color={color} />,
        }} 
      />
    </Tabs>
  );
}