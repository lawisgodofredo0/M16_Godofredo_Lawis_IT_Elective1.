import React from 'react';
import { StyleSheet } from 'react-native';
import Comment from './Comment';
import ChatScreen from './ChatScreen';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Comment/>
      <ChatScreen/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  }
});
