// ChatScreen.js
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

export default function ChatScreen({ navigation }) {
  const [messages, setMessages] = useState([
    {
      id: "1",
      text: "Hello!",
      fromMe: false,
      avatar: require("./assets/keyn.jpg"),
    },
    {
      id: "2",
      text: "Hi, how are you?",
      fromMe: true,
      avatar: require("./assets/lawis.jpg"),
    },
    {
      id: "3",
      text: "I am good, thanks!",
      fromMe: false,
      avatar: require("./assets/keyn.jpg"),
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim().length === 0) return;
    const newMessage = {
      id: (messages.length + 1).toString(),
      text: input.trim(),
      fromMe: true,
      avatar: require("./assets/lawis.jpg"),
    };
    setMessages([...messages, newMessage]);
    setInput("");
  };

  const renderItem = ({ item }) => {
    return (
      <View
        style={[
          styles.messageContainer,
          item.fromMe ? styles.rightContainer : styles.leftContainer,
        ]}
      >
        {!item.fromMe && <Image source={item.avatar} style={styles.avatar} />}
        <View
          style={[
            styles.bubble,
            item.fromMe ? styles.bubbleRight : styles.bubbleLeft,
          ]}
        >
          <Text style={[styles.bubbleText, item.fromMe && { color: "#fff" }]}>
            {item.text}
          </Text>
        </View>
        {item.fromMe && <Image source={item.avatar} style={styles.avatar} />}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chat</Text>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.navigate("Comments")}
        >
          <Text style={styles.headerButtonText}>Comments</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={80}
      >
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          style={styles.messageList}
          contentContainerStyle={{ paddingVertical: 10 }}
        />

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={input}
            onChangeText={setInput}
          />
          <Button title="Send" onPress={handleSend} color="#0084ff" />
        </View>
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
    justifyContent: "space-between",
  },
  messageList: {
    flex: 1,
    paddingHorizontal: 10,
  },
  messageContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginVertical: 5,
  },
  leftContainer: {
    justifyContent: "flex-start",
  },
  rightContainer: {
    justifyContent: "flex-end",
    alignSelf: "flex-end",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginHorizontal: 8,
  },
  bubble: {
    padding: 12,
    borderRadius: 20,
    maxWidth: "70%",
  },
  bubbleLeft: {
    backgroundColor: "#e1e1e1",
  },
  bubbleRight: {
    backgroundColor: "#0084ff",
  },
  bubbleText: {
    color: "#000",
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    alignItems: "center",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: Platform.OS === "ios" ? 12 : 8,
    marginRight: 10,
  },
});
