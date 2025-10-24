import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NoteDetailScreen = ({ route, navigation }: any) => {
  const { note } = route.params;
  const [title, setTitle] = useState(note.title);
  const [description, setDescription] = useState(note.description);
  const [isEditing, setIsEditing] = useState(false);

  // 🔹 Delete Note
  const handleDelete = async () => {
    Alert.alert('Confirm Delete', 'Are you sure you want to delete this note?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            const storedNotes = await AsyncStorage.getItem('notes');
            const notes = storedNotes ? JSON.parse(storedNotes) : [];
            const updatedNotes = notes.filter((item: any) => item.id !== note.id);
            await AsyncStorage.setItem('notes', JSON.stringify(updatedNotes));
            Alert.alert('Deleted', 'Note deleted successfully.');
            navigation.goBack();
          } catch (error) {
            console.error('Error deleting note:', error);
            Alert.alert('Error', 'Failed to delete note.');
          }
        },
      },
    ]);
  };

  // 🔹 Save Edited Note
  const handleSaveEdit = async () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Validation', 'Please fill in both Title and Description.');
      return;
    }

    try {
      const storedNotes = await AsyncStorage.getItem('notes');
      const notes = storedNotes ? JSON.parse(storedNotes) : [];

      const updatedNotes = notes.map((item: any) =>
        item.id === note.id ? { ...item, title: title.trim(), description: description.trim() } : item
      );

      await AsyncStorage.setItem('notes', JSON.stringify(updatedNotes));
      Alert.alert('Success', 'Note updated successfully!');
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving edits:', error);
      Alert.alert('Error', 'Failed to update note.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>📝 Note Details</Text>

      {isEditing ? (
        <>
          {/* 🔹 Edit Mode */}
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="Enter Title"
            placeholderTextColor="#888"
          />
          <TextInput
            style={[styles.input, styles.descriptionInput]}
            value={description}
            onChangeText={setDescription}
            placeholder="Enter Description"
            placeholderTextColor="#888"
            multiline
            textAlignVertical="top"
          />
        </>
      ) : (
        <>
          {/* 🔹 View Mode */}
          <View style={styles.noteCard}>
            <Text style={styles.noteTitle}>{title}</Text>
            <Text style={styles.noteDescription}>{description}</Text>
          </View>
        </>
      )}

      {/* 🔹 Action Buttons */}
      <View style={styles.buttonContainer}>
        {isEditing ? (
          <>
            <TouchableOpacity style={[styles.btn, styles.saveBtn]} onPress={handleSaveEdit}>
              <Text style={styles.btnText}>💾 Save Changes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.cancelBtn]} onPress={() => setIsEditing(false)}>
              <Text style={styles.btnText}>✖ Cancel</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity style={[styles.btn, styles.editBtn]} onPress={() => setIsEditing(true)}>
              <Text style={styles.btnText}>✏️ Edit Note</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.deleteBtn]} onPress={handleDelete}>
              <Text style={styles.btnText}>🗑️ Delete Note</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.backBtn]} onPress={() => navigation.navigate('NotesList')}>
              <Text style={styles.btnText}>⬅️ Back to List</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ScrollView>
  );
};

export default NoteDetailScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F2F6FF',
    padding: 20,
    justifyContent: 'center',
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E3A8A',
    textAlign: 'center',
    marginBottom: 25,
  },
  noteCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  noteTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1E3A8A',
    marginBottom: 10,
  },
  noteDescription: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
  },
  input: {
    backgroundColor: '#fff',
    width: '100%',
    height: 50,
    borderRadius: 10,
    paddingHorizontal: 15,
    color: '#1E3A8A',
    fontSize: 15,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#93C5FD',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  descriptionInput: {
    height: 150,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    marginTop: 10,
  },
  btn: {
    width: '100%',
    height: 50,
    marginVertical: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    elevation: 3,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  editBtn: {
    backgroundColor: '#2563EB',
  },
  deleteBtn: {
    backgroundColor: '#DC2626',
  },
  saveBtn: {
    backgroundColor: '#16A34A',
  },
  cancelBtn: {
    backgroundColor: '#6B7280',
  },
  backBtn: {
    backgroundColor: '#1E3A8A',
  },
});
