import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AddNotesScreen = ({ navigation }: any) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // 🔹 Handle Save Note
  const handleSave = async () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Missing Fields', 'Please enter both title and description.');
      return;
    }

    try {
      const storedNotes = await AsyncStorage.getItem('notes');
      const notes = storedNotes ? JSON.parse(storedNotes) : [];

      const newNote = {
        id: Date.now().toString(),
        title: title.trim(),
        description: description.trim(),
      };

      await AsyncStorage.setItem('notes', JSON.stringify([...notes, newNote]));

      Alert.alert('Success', 'Note saved successfully!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save note.');
      console.error('Save note error:', error);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>Add New Note 📝</Text>

        {/* 🔹 Title Input */}
        <TextInput
          style={styles.input}
          placeholder="Enter Note Title"
          value={title}
          onChangeText={setTitle}
          placeholderTextColor="#888"
        />

        {/* 🔹 Description Input */}
        <TextInput
          style={[styles.input, styles.descriptionInput]}
          placeholder="Enter Note Description"
          value={description}
          onChangeText={setDescription}
          multiline
          textAlignVertical="top"
          placeholderTextColor="#888"
        />

        {/* 🔹 Save Button */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.btnText}>Save Note</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default AddNotesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F6FF', // soft blue background
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E3A8A',
    marginBottom: 25,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#fff',
    width: '90%',
    height: 50,
    borderRadius: 10,
    paddingHorizontal: 15,
    color: '#1E3A8A',
    fontSize: 15,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#93C5FD', // light blue border
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  descriptionInput: {
    height: 150,
    textAlignVertical: 'top',
  },
  saveBtn: {
    width: '90%',
    height: 50,
    marginTop: 30,
    backgroundColor: '#2563EB', // bright blue button
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    shadowColor: '#2563EB',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 17,
  },
});
