// CommentScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Image,
  TouchableOpacity,
} from "react-native";

export default function CommentScreen({ navigation }) {
  const [comments, setComments] = useState([
    {
      id: "1",
      user: "lawis",
      text: "Hello everyone",
      avatar: require("./assets/lawis.jpg"),
    },
    {
      id: "2",
      user: "godofredo",
      text: "Hello Lawis!",
      avatar: require("./assets/keyn.jpg"),
    },
  ]);

  const [inputUser, setInputUser] = useState("");
  const [inputText, setInputText] = useState("");

  const handleAddComment = () => {
    if (inputUser.trim().length === 0 || inputText.trim().length === 0) return;

    const avatarImage =
      inputUser.trim().toLowerCase() === "lawis"
        ? require("./assets/lawis.jpg")
        : require("./assets/keyn.jpg");

    const newComment = {
      id: (comments.length + 1).toString(),
      user: inputUser.trim(),
      text: inputText.trim(),
      avatar: avatarImage,
    };

    setComments((prev) => [newComment, ...prev]);
    setInputText("");
    // optionally you might clear inputUser if you wish
  };

  const renderComment = ({ item }) => (
    <View style={styles.commentContainer}>
      <Image source={item.avatar} style={styles.avatar} />
      <View style={styles.commentContent}>
        <Text style={styles.commentUser}>{item.user}</Text>
        <Text style={styles.commentText}>{item.text}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Comments</Text>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.navigate("Chat")}
        >
          <Text style={styles.headerButtonText}>Chats</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={80}
      >
        <View style={styles.inputSection}>
          <TextInput
            style={styles.inputUser}
            placeholder="Your name"
            value={inputUser}
            onChangeText={setInputUser}
          />
          <TextInput
            style={styles.inputText}
            placeholder="Write a comment..."
            value={inputText}
            onChangeText={setInputText}
          />
          <Button
            title="Add Comment"
            onPress={handleAddComment}
            color="#0084ff"
          />
        </View>

        <FlatList
          data={comments}
          keyExtractor={(item) => item.id}
          renderItem={renderComment}
          contentContainerStyle={styles.commentsList}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },
  header: {
    height: 60,
    backgroundColor: "#0084ff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  headerButton: {
    padding: 8,
    backgroundColor: "#fff",
    borderRadius: 5,
  },
  headerButtonText: {
    color: "#0084ff",
    fontSize: 14,
    fontWeight: "600",
  },
  container: {
    flex: 1,
  },
  inputSection: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },
  inputUser: {
    height: 40,
    borderColor: "#999",
    borderWidth: 1,
    marginBottom: 5,
    borderRadius: 5,
    paddingHorizontal: 8,
  },
  inputText: {
    height: 80,
    borderColor: "#999",
    borderWidth: 1,
    marginBottom: 5,
    borderRadius: 5,
    paddingHorizontal: 8,
    textAlignVertical: "top", // Android
  },
  commentsList: {
    padding: 10,
  },
  commentContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 10,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    marginRight: 10,
  },
  commentContent: {
    flex: 1,
  },
  commentUser: {
    fontWeight: "bold",
    marginBottom: 2,
    fontSize: 16,
    color: "#333",
  },
  commentText: {
    fontSize: 15,
    color: "#555",
  },
});
