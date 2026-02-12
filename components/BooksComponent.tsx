import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import AddBookForm from './AddBookForm';

interface Book {
  id: string;
  name: string;
  title: string;
  description: string;
  authorName: string;
  coverImage?: string;
  bookImage?: string;
  pdf?: string;
}

interface BooksComponentProps {
  onBookPress?: (book: any) => void;
  onCreateBook?: () => void;
  onEditBook?: (book: any) => void;
}

const BooksComponent: React.FC<BooksComponentProps> = ({ 
  onBookPress,
  onCreateBook,
  onEditBook 
}) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddBook = (bookData: Omit<Book, 'id'>) => {
    const newBook: Book = {
      ...bookData,
      id: Date.now().toString(),
    };
    setBooks(prev => [...prev, newBook]);
    setShowAddForm(false);
  };

  const handleCreateBook = () => {
    setShowAddForm(true);
  };

  const renderBook = ({ item }: { item: Book }) => (
    <View style={styles.bookItemWrapper}>
      <TouchableOpacity onPress={() => onBookPress?.(item)} activeOpacity={0.7}>
        <View style={styles.bookCard}>
          <Image 
            source={item.coverImage ? { uri: item.coverImage } : require('../assets/studentimageforbooking.png')}
            style={styles.bookCover}
            resizeMode="cover"
          />
          <View style={styles.bookInfo}>
            <Text style={styles.bookName}>{item.name}</Text>
            <Text style={styles.bookTitle}>{item.title}</Text>
            <Text style={styles.bookAuthor}>by {item.authorName}</Text>
            <Text style={styles.bookDescription} numberOfLines={2}>{item.description}</Text>
          </View>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.editBookButton}
        onPress={() => onEditBook?.(item)}
      >
        <MaterialIcons name="edit" size={16} color="#16423C" />
        <Text style={styles.editBookText}>Edit</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#16423C" />
        <Text style={styles.loadingText}>Loading books...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {books.length === 0 ? (
        <View style={[styles.container, styles.centered]}>
          <MaterialIcons name="menu-book" size={64} color="#CCCCCC" />
          <Text style={styles.noBooksTitle}>No books yet</Text>
          <Text style={styles.noBooksSubtitle}>Please create one to get started</Text>
        </View>
      ) : (
        <FlatList
          data={books}
          renderItem={renderBook}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
      )}
      <TouchableOpacity style={styles.createButton} onPress={handleCreateBook}>
        <Text style={styles.createButtonText}>Create New Book</Text>
      </TouchableOpacity>

      <AddBookForm
        visible={showAddForm}
        onClose={() => setShowAddForm(false)}
        onSubmit={handleAddBook}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  listContainer: {
    paddingBottom: 100,
  },
  createButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#16423C',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666666',
  },
  bookItemWrapper: {
    position: 'relative',
  },
  bookCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  bookCover: {
    width: 80,
    height: 100,
    borderRadius: 12,
    marginRight: 20,
    backgroundColor: '#E2E8F0',
  },
  bookInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  bookName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A202C',
    marginBottom: 6,
  },
  bookTitle: {
    fontSize: 16,
    color: '#16423C',
    fontWeight: '600',
    marginBottom: 6,
  },
  bookAuthor: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 10,
    fontStyle: 'italic',
  },
  bookDescription: {
    fontSize: 14,
    color: '#4A5568',
    lineHeight: 20,
  },
  editBookButton: {
    position: 'absolute',
    top: 10,
    right: 80,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 3,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
    gap: 2,
  },
  editBookText: {
    fontSize: 10,
    color: '#16423C',
    fontWeight: 'bold',
  },
  noBooksTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#666666',
    marginTop: 16,
    textAlign: 'center',
  },
  noBooksSubtitle: {
    fontSize: 16,
    color: '#999999',
    marginTop: 8,
    textAlign: 'center',
  },
});

export default BooksComponent;