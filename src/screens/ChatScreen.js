/**
 * Pantalla de Chat/Mensajes (Mockup - Mensajes)
 */

import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {MaterialIcons as Icon} from '@expo/vector-icons';

const ChatScreen = ({navigation}) => {
  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'Olivia López',
      text: 'Hola, ¿cómo está el paciente hoy?',
      time: '09:00',
      isMe: false,
    },
    {
      id: '2',
      sender: 'Yo',
      text: 'Bien, gracias por preguntar',
      time: '09:05',
      isMe: true,
    },
  ]);
  const [inputText, setInputText] = useState('');

  const renderMessage = ({item}) => (
    <View
      style={[
        styles.messageContainer,
        item.isMe ? styles.myMessage : styles.otherMessage,
      ]}>
      <View
        style={[
          styles.messageBubble,
          item.isMe ? styles.myBubble : styles.otherBubble,
        ]}>
        <Text style={styles.messageText}>{item.text}</Text>
        <Text style={styles.messageTime}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Icon name="menu" size={28} color="#333" />
        <Text style={styles.headerTitle}>Chat: Olivia López</Text>
        <View style={styles.headerRight}>
          <Icon name="notifications" size={28} color="#333" />
          <Icon name="settings" size={28} color="#333" style={styles.settingsIcon} />
        </View>
      </View>

      {/* Lista de mensajes */}
      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.messagesList}
      />

      {/* Input de mensaje */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Escribe un mensaje..."
          placeholderTextColor="#999"
          value={inputText}
          onChangeText={setInputText}
          multiline
        />
        <TouchableOpacity style={styles.sendButton}>
          <Icon name="send" size={24} color="#2196F3" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  headerRight: {
    flexDirection: 'row',
    gap: 15,
  },
  settingsIcon: {
    marginLeft: 0,
  },
  messagesList: {
    padding: 20,
  },
  messageContainer: {
    marginBottom: 15,
  },
  myMessage: {
    alignItems: 'flex-end',
  },
  otherMessage: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '70%',
    padding: 12,
    borderRadius: 12,
  },
  myBubble: {
    backgroundColor: '#2196F3',
  },
  otherBubble: {
    backgroundColor: '#E3F2FD',
  },
  messageText: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 5,
  },
  messageTime: {
    fontSize: 12,
    color: '#666666',
    alignSelf: 'flex-end',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    maxHeight: 100,
    marginRight: 10,
  },
  sendButton: {
    padding: 5,
  },
});

export default ChatScreen;

