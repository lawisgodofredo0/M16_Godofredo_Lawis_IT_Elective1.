// App.js

import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';

export default function ChatScreen() {
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hello!', fromMe: false },
    { id: '2', text: 'Hi, how are you?', fromMe: true },
    { id: '3', text: 'I am good, thanks!', fromMe: false },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim().length === 0) {
      return;
    }
    const newMessage = {
      id: (messages.length + 1).toString(),
      text: input.trim(),
      fromMe: true,
    };
    setMessages([...messages, newMessage]);
    setInput('');
  };

  const renderItem = ({ item }) => {
    return (
      <View
        style={[
          styles.bubble,
          item.fromMe ? styles.bubbleRight : styles.bubbleLeft,
        ]}
      >
        <Text style={styles.bubbleText}>{item.text}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={80}
      >
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          style={styles.messageList}
        />
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={input}
            onChangeText={setInput}
          />
          <Button title="Send" onPress={handleSend} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  messageList: {
    flex: 1,
    padding: 10,
  },
  bubble: {
    padding: 10,
    marginVertical: 5,
    marginHorizontal: 10,
    borderRadius: 15,
    maxWidth: '75%',
  },
  bubbleLeft: {
    backgroundColor: '#eee',
    alignSelf: 'flex-start',
  },
  bubbleRight: {
    backgroundColor: '#0084ff',
    alignSelf: 'flex-end',
  },
  bubbleText: {
    color: '#000',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 10,
  },
});
