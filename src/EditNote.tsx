import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const EditNote = ({ route, navigation }: any) => {
  const { note } = route.params; // note passed from NotesList
  const [title, setTitle] = useState(note.title);
  const [description, setDescription] = useState(note.description);

  // 🔹 Handle update
  const handleUpdate = async () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Missing Fields', 'Please fill out all fields.');
      return;
    }

    try {
      const storedNotes = await AsyncStorage.getItem('notes');
      if (storedNotes) {
        const notes = JSON.parse(storedNotes);

        const updatedNotes = notes.map((n: any) =>
          n.id === note.id ? { ...n, title, description } : n
        );

        await AsyncStorage.setItem('notes', JSON.stringify(updatedNotes));

        Alert.alert('Success', 'Note updated successfully!');
        navigation.goBack();
      }
    } catch (error) {
      console.log('Error updating note:', error);
      Alert.alert('Error', 'Failed to update note.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.heading}>Edit Your Note 🖋️</Text>

        {/* Title */}
        <TextInput
          style={styles.input}
          placeholder="Enter Title"
          value={title}
          onChangeText={setTitle}
          placeholderTextColor="#888"
        />

        {/* Description */}
        <TextInput
          style={[styles.input, styles.descriptionInput]}
          placeholder="Enter Description"
          value={description}
          onChangeText={setDescription}
          multiline
          textAlignVertical="top"
          placeholderTextColor="#888"
        />

        {/* Update Button */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleUpdate}>
          <Text style={styles.btnText}>Update Note</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default EditNote;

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
    borderColor: '#93C5FD',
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
    backgroundColor: '#2563EB',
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
