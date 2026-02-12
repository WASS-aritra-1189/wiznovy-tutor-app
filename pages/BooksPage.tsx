import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import BooksComponent from '../components/BooksComponent';

interface BooksPageProps {
  navigation?: any;
  onBack?: () => void;
}

const BooksPage: React.FC<BooksPageProps> = ({ navigation, onBack }) => {
  const handleBookPress = (book: any) => {
    // Navigate to book details if needed
    console.log('Book pressed:', book.name);
  };
  
  const handleCreateBook = () => {
    // This will be handled by BooksComponent
  };

  const handleEditBook = (book: any) => {
    console.log('✏️ BooksPage: Editing book:', book.name);
    // Navigate to edit book if needed
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#16423C" />
      
      {/* Header with back button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack || (() => navigation?.goBack())} style={styles.backButton}>
          <MaterialIcons name="keyboard-arrow-left" size={24} color="#FFFFFF" />
          <Text style={styles.backText}>My Books</Text>
        </TouchableOpacity>
        <View style={styles.headerPlaceholder} />
      </View>
      
      <BooksComponent 
        onBookPress={handleBookPress} 
        onCreateBook={handleCreateBook}
        onEditBook={handleEditBook}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
    backgroundColor: '#16423C',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 4,
    paddingTop: 36,
  },
  backText: {
    fontSize: 16,
    color: '#FFFFFF',
    marginLeft: 0,
  },
  headerPlaceholder: {
    width: 24,
  },
});

export default BooksPage;

export default BooksPage;