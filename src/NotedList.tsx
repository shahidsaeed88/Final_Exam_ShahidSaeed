import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Note {
  id: string;
  title: string;
  description: string;
}

const NotesList = ({ navigation }: any) => {
  const [notes, setNotes] = useState<Note[]>([]);

  // 🔹 Load notes from AsyncStorage
  useEffect(() => {
    const loadNotes = async () => {
      try {
        const storedNotes = await AsyncStorage.getItem('notes');
        if (storedNotes) {
          setNotes(JSON.parse(storedNotes));
        }
      } catch (error) {
        console.log('Error loading notes:', error);
      }
    };
    const unsubscribe = navigation.addListener('focus', loadNotes);
    return unsubscribe;
  }, [navigation]);

  // 🔹 Delete note
  const handleDelete = async (id: string) => {
    Alert.alert('Confirm Delete', 'Are you sure you want to delete this note?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const updatedNotes = notes.filter(note => note.id !== id);
          setNotes(updatedNotes);
          await AsyncStorage.setItem('notes', JSON.stringify(updatedNotes));
        },
      },
    ]);
  };

  // 🔹 Render each note card
  const renderItem = ({ item }: { item: Note }) => (
    <View style={styles.noteCard}>
      <View style={{ flex: 1 }}>
        <Text style={styles.noteTitle}>{item.title}</Text>
        <Text style={styles.notePreview}>
          {item.description.length > 60
            ? item.description.substring(0, 60) + '...'
            : item.description}
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: '#3B82F6' }]}
          onPress={() => navigation.navigate('ViewNote', { note: item })}
        >
          <Text style={styles.actionText}>View</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: '#10B981' }]}
          onPress={() => navigation.navigate('EditNote', { note: item })}
        >
          <Text style={styles.actionText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: '#EF4444' }]}
          onPress={() => handleDelete(item.id)}
        >
          <Text style={styles.actionText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* 🔹 View Profile Link */}
      <TouchableOpacity
        style={styles.profileLinkContainer}
        onPress={() => navigation.navigate('UserProfile')}
      >
        <Text style={styles.profileLink}>👤 View Profile</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>My Notes</Text>

      {notes.length === 0 ? (
        <Text style={styles.emptyText}>No notes found. Add one!</Text>
      ) : (
        <FlatList
          data={notes}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* 🔹 Add Note Floating Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddNotes')}
      >
        <Text style={styles.addButtonText}>+ Add Note</Text>
      </TouchableOpacity>
    </View>
  );
};

export default NotesList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F6FF', // Soft blue background
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  profileLinkContainer: {
    alignSelf: 'flex-end',
    marginBottom: 10,
    marginRight: 5,
  },
  profileLink: {
    color: '#2563EB',
    fontWeight: '600',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E3A8A',
    marginBottom: 20,
    textAlign: 'center',
  },
  noteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E0E7FF', // Light border
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 2,
  },
  noteTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  notePreview: {
    fontSize: 14,
    color: '#334155',
    marginTop: 5,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  actionBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginHorizontal: 3,
  },
  actionText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    color: '#1E3A8A',
    fontSize: 16,
    marginTop: 60,
    opacity: 0.8,
  },
  addButton: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    backgroundColor: '#2563EB',
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 25,
    elevation: 5,
    shadowColor: '#2563EB',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
