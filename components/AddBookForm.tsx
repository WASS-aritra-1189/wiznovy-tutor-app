import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Modal, 
  TextInput, 
  TouchableOpacity, 
  ScrollView,
  Image,
  Alert
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';

interface AddBookFormProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (bookData: {
    name: string;
    title: string;
    description: string;
    authorName: string;
    coverImage?: string;
    bookImage?: string;
    pdf?: string;
  }) => void;
}

const AddBookForm: React.FC<AddBookFormProps> = ({ visible, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    description: '',
    authorName: '',
    coverImage: '',
    bookImage: '',
    pdf: '',
  });

  const resetForm = () => {
    setFormData({
      name: '',
      title: '',
      description: '',
      authorName: '',
      coverImage: '',
      bookImage: '',
      pdf: '',
    });
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = () => {
    if (!formData.name.trim() || !formData.title.trim() || !formData.authorName.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    onSubmit(formData);
    resetForm();
  };

  const pickImage = async (type: 'cover' | 'book') => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: type === 'cover' ? [3, 4] : [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setFormData(prev => ({
        ...prev,
        [type === 'cover' ? 'coverImage' : 'bookImage']: result.assets[0].uri
      }));
    }
  };

  const pickPDF = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        setFormData(prev => ({ ...prev, pdf: result.assets[0].uri }));
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick PDF file');
    }
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <MaterialIcons name="close" size={24} color="#333333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add New Book</Text>
          <TouchableOpacity onPress={handleSubmit} style={styles.saveButton}>
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.section}>
            <Text style={styles.label}>Book Name *</Text>
            <TextInput
              style={styles.input}
              value={formData.name}
              onChangeText={(text) => setFormData(prev => ({ ...prev, name: text }))}
              placeholder="Enter book name"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Title *</Text>
            <TextInput
              style={styles.input}
              value={formData.title}
              onChangeText={(text) => setFormData(prev => ({ ...prev, title: text }))}
              placeholder="Enter book title"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Author Name *</Text>
            <TextInput
              style={styles.input}
              value={formData.authorName}
              onChangeText={(text) => setFormData(prev => ({ ...prev, authorName: text }))}
              placeholder="Enter author name"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.description}
              onChangeText={(text) => setFormData(prev => ({ ...prev, description: text }))}
              placeholder="Enter book description"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Cover Image</Text>
            <TouchableOpacity style={styles.imageButton} onPress={() => pickImage('cover')}>
              {formData.coverImage ? (
                <Image source={{ uri: formData.coverImage }} style={styles.previewImage} />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <MaterialIcons name="image" size={48} color="#A0AEC0" />
                  <Text style={styles.imagePlaceholderText}>Tap to add cover image</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Book Image</Text>
            <TouchableOpacity style={styles.imageButton} onPress={() => pickImage('book')}>
              {formData.bookImage ? (
                <Image source={{ uri: formData.bookImage }} style={styles.previewImage} />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <MaterialIcons name="image" size={48} color="#A0AEC0" />
                  <Text style={styles.imagePlaceholderText}>Tap to add book image</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>PDF File</Text>
            <TouchableOpacity style={styles.pdfButton} onPress={pickPDF}>
              <MaterialIcons name="picture-as-pdf" size={24} color="#16423C" />
              <Text style={styles.pdfButtonText}>
                {formData.pdf ? 'PDF Selected' : 'Select PDF File'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.bottomSpacing} />
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  closeButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#F7FAFC',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A202C',
  },
  saveButton: {
    backgroundColor: '#16423C',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: '#16423C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  section: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 12,
  },
  input: {
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#1A202C',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  imageButton: {
    borderWidth: 2,
    borderColor: '#CBD5E0',
    borderStyle: 'dashed',
    borderRadius: 16,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F7FAFC',
  },
  imagePlaceholder: {
    alignItems: 'center',
  },
  imagePlaceholderText: {
    fontSize: 16,
    color: '#718096',
    marginTop: 12,
    fontWeight: '500',
  },
  previewImage: {
    width: '100%',
    height: '100%',
    borderRadius: 14,
  },
  pdfButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#16423C',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#F0FDF4',
  },
  pdfButtonText: {
    fontSize: 16,
    color: '#16423C',
    marginLeft: 12,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: 40,
  },
});

export default AddBookForm;