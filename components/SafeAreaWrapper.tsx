import React from 'react';
import { View, StyleSheet } from 'react-native';

interface SafeAreaWrapperProps {
  children: React.ReactNode;
  backgroundColor?: string;
}

const SafeAreaWrapper: React.FC<SafeAreaWrapperProps> = ({ 
  children, 
  backgroundColor = '#FFFFFF' 
}) => {
  return (
    <View style={[styles.container, { backgroundColor }]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default SafeAreaWrapper;