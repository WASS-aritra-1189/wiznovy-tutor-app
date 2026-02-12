import React from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

interface AppWrapperProps {
  children: React.ReactNode;
  backgroundColor?: string;
  statusBarStyle?: 'light' | 'dark';
}

const AppWrapper: React.FC<AppWrapperProps> = ({ 
  children, 
  backgroundColor = '#16423C',
  statusBarStyle = 'light'
}) => {
  return (
    <View style={styles.container}>
      <StatusBar 
        style={statusBarStyle}
        backgroundColor={backgroundColor}
      />
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});

export default AppWrapper;