// App.js
import React from "react";
import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ChatScreen from "./ChatScreen";
import CommentScreen from "./CommentScreen"; // renamed from Comment to CommentScreen for clarity

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Chat"
        screenOptions={{
          headerStyle: { backgroundColor: "#0084ff" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen
          name="Chat"
          component={ChatScreen}
          options={{ title: "Chats" }}
        />
        <Stack.Screen
          name="Comments"
          component={CommentScreen}
          options={{ title: "Comments" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  // you may not need styles here since the navigator handles the layout
});
