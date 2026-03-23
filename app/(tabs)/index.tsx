import { Ionicons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import { FlatList, Keyboard, Modal, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
export default function HomeScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [notes, setNotes] = useState([]);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const titleRef = useRef(null);
  const contentRef = useRef(null);

  const handleSaveNote = () => {
    if (noteTitle.trim() === '') {
      alert('Please enter a note title');
      return;
    }
    
    const newNote = {
      id: Date.now(),
      title: noteTitle,
      content: noteContent,
      timestamp: new Date().toLocaleDateString(),
    };
    
    setNotes([newNote, ...notes]);
    setNoteTitle('');
    setNoteContent('');
    setModalVisible(false);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.inner}>
          <Text style={styles.title}>My</Text>
          <Text style={styles.titleAccent}>Notes ✦</Text>
          <Text style={styles.subtitle}>What's on your mind?</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="search" size={18} color="#8A8278" />
            <TextInput
              style={styles.input}
              placeholder="Search notes..."
              placeholderTextColor="#C8BFB0"
            />
          </View>
          <View style={styles.btnContainer}>
            <TouchableOpacity style={styles.button} onPress={()=>setModalVisible(true)}>
              <Ionicons name="add" size={24} color="white" />
            </TouchableOpacity>
          </View>

           <Modal visible={modalVisible} animationType="slide" transparent={true} onRequestClose={() => setModalVisible(false)}>
  <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
    <View style={styles.overlay}>
      <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
        <View style={styles.modalCard}>
          <View style={styles.modalHeader}>
            <TouchableOpacity style={styles.buttonBack} onPress={() => setModalVisible(false)}>
              <Ionicons name="arrow-back" size={24} color="#1A1714" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>New Note</Text>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSaveNote}>
              <Text style={styles.saveBtnText}>Save</Text>
            </TouchableOpacity>
          </View>
          <TextInput 
            ref={titleRef}
            style={styles.modalInput} 
            placeholder="Note title" 
            placeholderTextColor="#C8BFB0"
            value={noteTitle}
            onChangeText={setNoteTitle}
          />
          <TextInput 
            ref={contentRef}
            style={[styles.modalInput, styles.modalInputBody]} 
            placeholder="Note content" 
            placeholderTextColor="#C8BFB0" 
            multiline 
            textAlignVertical="top"
            value={noteContent}
            onChangeText={setNoteContent}
          />
        </View>
      </TouchableWithoutFeedback>
    </View>
  </TouchableWithoutFeedback>
</Modal>
          <FlatList
            data={notes}
            renderItem={({ item }) => (
              <View style={styles.noteItem}>
                <Text style={styles.noteTitle}>{item.title}</Text>
                <Text style={styles.noteContent} numberOfLines={2}>{item.content}</Text>
                <Text style={styles.noteDate}>{item.timestamp}</Text>
              </View>
            )}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No notes yet. Create one!</Text>
            }
          />
          </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F0E8',
  },
  inner: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: '300',
    color: '#1A1714',
    lineHeight: 52,
  },
  titleAccent: {
    fontSize: 48,
    fontWeight: '600',
    color: '#C8A97E',
    lineHeight: 52,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#8A8278',
    marginBottom: 28,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8E0D0',
    borderRadius: 16,
    paddingHorizontal: 16,
    gap: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 15,
    color: '#1A1714',
  },
  btnContainer: {
    marginTop: 20,
  },
  button: {
    left: 260,
    width: 60,
    backgroundColor: '#1A1714',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
},
overlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.4)',
  justifyContent: 'flex-end',
},
modalCard: {
  backgroundColor: '#F5F0E8',
  borderTopLeftRadius: 28,
  borderTopRightRadius: 28,
  padding: 24,
  gap: 14,
},
modalHeader: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 8,
},
buttonBack: {
  width: 40,
  height: 40,
  borderRadius: 14,
  backgroundColor: '#E8E0D0',
  alignItems: 'center',
  justifyContent: 'center',
},
modalTitle: {
  fontSize: 20,
  fontWeight: '600',
  color: '#1A1714',
},
saveBtn: {
  backgroundColor: '#1A1714',
  paddingVertical: 10,
  paddingHorizontal: 20,
  borderRadius: 14,
},
saveBtnText: {
  color: '#F5F0E8',
  fontWeight: '600',
  fontSize: 14,
},
modalInput: {
  backgroundColor: '#E8E0D0',
  borderRadius: 16,
  paddingHorizontal: 16,
  paddingVertical: 14,
  fontSize: 15,
  color: '#1A1714',
},
modalInputBody: {
  height: 160,
},
noteItem: {
  backgroundColor: '#FFF',
  borderRadius: 12,
  padding: 16,
  marginBottom: 10,
  borderLeftWidth: 4,
  borderLeftColor: '#C8A97E',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 2,
},
noteTitle: {
  fontSize: 16,
  fontWeight: '600',
  color: '#1A1714',
  marginBottom: 8,
},
noteContent: {
  fontSize: 14,
  color: '#8A8278',
  marginBottom: 8,
  lineHeight: 20,
},
noteDate: {
  fontSize: 12,
  color: '#C8BFB0',
},
emptyText: {
  fontSize: 14,
  color: '#8A8278',
  textAlign: 'center',
  marginTop: 40,
  fontStyle: 'italic',
},

});