import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar
} from 'react-native';

const LocalTaskInput = ({ onAddTask }) => {
  const [text, setText] = useState('');

  const handlePress = () => {
    if (text.trim().length === 0) {
      alert('Por favor, escriba una descripción válida.');
      return; 
    }
    onAddTask(text);
    setText('');
  };

  return (
    <View style={styles.inputCard}>
      <TextInput
        multiline
        onChangeText={setText}
        placeholder="Ingresa una nueva descripción..."
        placeholderTextColor="#94A3B8"
        style={styles.input}
        value={text}
      />
      <TouchableOpacity activeOpacity={0.8} onPress={handlePress} style={styles.button}>
        <Text style={styles.buttonText}>+ Add Task</Text>
      </TouchableOpacity>
    </View>
  );
};

const LocalTaskItem = ({ task, onToggleTask, onDeleteTask }) => {
  return (
    <View style={styles.taskCard}>
      <View style={styles.leftRow}>

        <TouchableOpacity
          onPress={() => onToggleTask(task.id)}
          style={[styles.checkbox, task.completed && styles.checkboxCompleted]}
        >
          {task.completed && <Text style={styles.checkMark}>✓</Text>}
        </TouchableOpacity>

        <Text style={[styles.taskText, task.completed && styles.taskTextCompleted]}>
          {task.text}
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => onDeleteTask(task.id)}
        style={styles.deleteButton}
      >
        <Text style={styles.deleteIcon}>🗑</Text>
      </TouchableOpacity>
    </View>
  );
};

export default function App() {
  const [tasks, setTasks] = useState([
    { id: '1', text: 'Proyecto final de Edwin', completed: false },
    { id: '2', text: 'Tarea de Hugo', completed: false },
    { id: '3', text: 'Ir de compras', completed: true },
  ]);

  const handleAddTask = (text) => {
    const newTask = {
      id: Date.now().toString(),
      text: text,
      completed: false,
    };
    setTasks([newTask, ...tasks]);
  };

  const handleToggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      <View style={styles.content}>
        <Text style={styles.title}>Mis Tareas</Text>

        <LocalTaskInput onAddTask={handleAddTask} />

        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ marginTop: 10 }}
        >
          {tasks.length === 0 ? (
            <Text style={styles.emptyText}>No tienes tareas pendientes</Text>
          ) : (
            tasks.map((item) => (
              <LocalTaskItem
                key={item.id}
                task={item}
                onToggleTask={handleToggleTask}
                onDeleteTask={handleDeleteTask}
              />
            ))
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 20,
  },
  inputCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#334155',
    textAlignVertical: 'top',
    minHeight: 60,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#d81d30',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  taskCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    elevation: 1,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 12,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: '#94A3B8',
    borderRadius: 6,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    borderColor: '#1D4ED8',
    backgroundColor: '#1D4ED8',
  },
  checkMark: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  taskText: {
    fontSize: 15,
    color: '#334155',
    flex: 1,
  },
  taskTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#94A3B8',
  },
  deleteButton: {
    backgroundColor: '#EF4444',
    width: 32,
    height: 32,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteIcon: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  emptyText: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 40,
    fontSize: 16,
  },
});