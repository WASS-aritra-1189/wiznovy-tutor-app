import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { createCourse } from '../store/courseSlice';
import CourseFormBase from '../components/CourseFormBase';
import SuccessPopup from '../components/SuccessPopup';
import ErrorPopup from '../components/ErrorPopup';
import { validateCourseForm, formatCourseData } from '../utils/courseUtils';
import { courseStyles } from '../styles/courseStyles';

interface CreateCoursePageProps {
  onSubmit?: (courseData: any) => void;
  onBack?: () => void;
  navigation?: any;
}

// Initial form state
const initialFormState = {
  courseName: '',
  duration: '',
  startDate: '',
  endDate: '',
  price: '',
  discountedPrice: '',
  description: '',
  totalLectures: '',
  validityDays: '',
  authorMessage: '',
  accessType: 'PAID' as 'PAID' | 'FREE',
};

// Custom hook for form management
const useCourseForm = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [datePickerType, setDatePickerType] = useState<'start' | 'end' | null>(null);
  const [popup, setPopup] = useState({
    visible: false,
    type: 'success' as 'success' | 'error',
    message: '',
  });

  const resetForm = useCallback(() => {
    setFormData(initialFormState);
  }, []);

  const updateFormField = useCallback((field: keyof typeof initialFormState, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const showPopup = useCallback((type: 'success' | 'error', message: string, duration = 3000) => {
    setPopup({ visible: true, type, message });
    setTimeout(() => setPopup({ visible: false, type, message: '' }), duration);
  }, []);

  const handleDateChange = useCallback((selectedDate?: Date) => {
    if (!selectedDate || !datePickerType) return;
    
    const dateString = selectedDate.toISOString().split('T')[0];
    updateFormField(datePickerType === 'start' ? 'startDate' : 'endDate', dateString);
    setDatePickerType(null);
  }, [datePickerType, updateFormField]);

  const showDatePicker = useCallback((type: 'start' | 'end') => {
    setDatePickerType(type);
  }, []);

  return {
    formData,
    popup,
    datePickerType,
    resetForm,
    updateFormField,
    showPopup,
    handleDateChange,
    showDatePicker,
    setDatePickerType,
  };
};

const CreateCoursePage: React.FC<CreateCoursePageProps> = ({ onSubmit, onBack, navigation }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.course);
  
  const {
    formData,
    popup,
    datePickerType,
    resetForm,
    updateFormField,
    showPopup,
    handleDateChange,
    showDatePicker,
    setDatePickerType,
  } = useCourseForm();

  const handleSubmit = async () => {
    const validationError = validateCourseForm(
      formData.courseName,
      formData.description,
      formData.price,
      formData.duration,
      formData.startDate,
      formData.endDate
    );
    
    if (validationError) {
      showPopup('error', validationError);
      return;
    }
    
    const courseData = formatCourseData(
      formData.courseName,
      formData.description,
      formData.price,
      formData.discountedPrice,
      formData.validityDays,
      formData.accessType,
      formData.duration,
      formData.totalLectures,
      formData.authorMessage,
      formData.startDate,
      formData.endDate
    );
    
    try {
      const result = await dispatch(createCourse(courseData));
      
      if (result.type.endsWith('/fulfilled')) {
        showPopup('success', 'Course created successfully!', 2000);
        setTimeout(() => {
          resetForm();
          onSubmit?.(result.payload);
          setTimeout(() => handleBack(), 100);
        }, 2000);
      } else {
        const errorMsg = result.payload?.message || error || 'Failed to create course';
        showPopup('error', errorMsg);
      }
    } catch (err) {
      console.error('Course creation failed:', err);
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      showPopup('error', errorMessage);
    }
  };

  const handleBack = useCallback(() => {
    try {
      if (onBack) {
        onBack();
      } else if (navigation?.navigate) {
        navigation.navigate('Home');
      }
    } catch (error) {
      console.error('Navigation error:', error);
    }
  }, [onBack, navigation]);

  return (
    <View style={courseStyles.container}>
      <StatusBar style="light" backgroundColor="#16423C" />
      
      <View style={courseStyles.header}>
        <TouchableOpacity onPress={handleBack} style={courseStyles.backButton}>
          <MaterialIcons name="keyboard-arrow-left" size={24} color="#FFFFFF" />
          <Text style={courseStyles.backText}>Create New Course</Text>
        </TouchableOpacity>
        <View style={courseStyles.headerPlaceholder} />
      </View>
      
      <KeyboardAvoidingView 
        style={courseStyles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <CourseFormBase
          courseName={formData.courseName}
          setCourseName={(value) => updateFormField('courseName', value)}
          accessType={formData.accessType}
          setAccessType={(value) => updateFormField('accessType', value)}
          duration={formData.duration}
          setDuration={(value) => updateFormField('duration', value)}
          totalLectures={formData.totalLectures}
          setTotalLectures={(value) => updateFormField('totalLectures', value)}
          validityDays={formData.validityDays}
          setValidityDays={(value) => updateFormField('validityDays', value)}
          startDate={formData.startDate}
          setShowStartDatePicker={() => showDatePicker('start')}
          endDate={formData.endDate}
          setShowEndDatePicker={() => showDatePicker('end')}
          price={formData.price}
          setPrice={(value) => updateFormField('price', value)}
          discountedPrice={formData.discountedPrice}
          setDiscountedPrice={(value) => updateFormField('discountedPrice', value)}
          description={formData.description}
          setDescription={(value) => updateFormField('description', value)}
          authorMessage={formData.authorMessage}
          setAuthorMessage={(value) => updateFormField('authorMessage', value)}
        />
        
        <View style={courseStyles.buttonContainer}>
          <TouchableOpacity style={courseStyles.cancelButton} onPress={handleBack}>
            <Text style={courseStyles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[courseStyles.submitButton, loading.create && courseStyles.submitButtonDisabled]} 
            onPress={handleSubmit}
            disabled={loading.create}
          >
            <Text style={courseStyles.submitButtonText}>
              {loading.create ? 'Creating...' : 'Create Course'}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
      
      {datePickerType && (
        <DateTimePicker
          value={(() => {
            let dateValue = new Date();
            if (datePickerType === 'start' && formData.startDate) {
              dateValue = new Date(formData.startDate);
            } else if (datePickerType === 'end' && formData.endDate) {
              dateValue = new Date(formData.endDate);
            }
            return dateValue;
          })()}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            if (event.type === 'dismissed') {
              setDatePickerType(null);
            } else {
              handleDateChange(selectedDate);
            }
          }}
        />
      )}
      
      <SuccessPopup
        visible={popup.visible && popup.type === 'success'}
        message={popup.message}
        onClose={() => showPopup('success', '', 0)}
      />
      
      <ErrorPopup
        visible={popup.visible && popup.type === 'error'}
        message={popup.message}
        onClose={() => showPopup('error', '', 0)}
      />
    </View>
  );
};

export default CreateCoursePage;