import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

// Individual comment component
const Comment = ({ comment }) => (
  <View style={styles.commentContainer}>
    {comment.avatarUrl && (
      <Image source={{ uri: comment.avatarUrl }} style={styles.avatar} />
    )}
    <View style={styles.commentContent}>
      <Text style={styles.username}>{comment.username}</Text>
      <Text style={styles.commentText}>{comment.text}</Text>
    </View>
  </View>
);

const CommentSection = () => {
  const [comments, setComments] = useState([]);
  const [inputText, setInputText] = useState('');

  const handleCommentSubmit = () => {
    if (!inputText.trim()) return;
    const newComment = {
      id: Date.now().toString(),
      username: '',      // Can be passed as prop in real use
      text: inputText,
      avatarUrl: null,          // Add URL if you like
    };
    setComments(prev => [newComment, ...prev]);
    setInputText('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={comments}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <Comment comment={item} />}
        ListEmptyComponent={() => (
          <Text style={styles.emptyText}>No comments yet. Be the first!</Text>
        )}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'android' ? 'padding' : undefined}
        keyboardVerticalOffset={100}
      >
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Add a comment..."
          />
          <TouchableOpacity onPress={handleCommentSubmit} style={styles.button}>
            <Text style={styles.buttonText}>Comment</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  commentContainer: {
    flexDirection: 'row',
    margin: 8,
    alignItems: 'flex-start',
  },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  commentContent: { marginLeft: 8, flex: 1 },
  username: { fontWeight: 'bold', marginBottom: 2 },
  commentText: { fontSize: 14 },
  emptyText: { textAlign: 'center', marginTop: 20, color: '#888' },
  inputContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: '#ddd',
    padding: 8,
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  input: {
    flex: 1,
    padding: 8,
    backgroundColor: '#fff',
    borderRadius: 20,
  },
  button: { marginLeft: 8 },
  buttonText: { color: '#007aff', fontWeight: 'bold' },
});

export default CommentSection;