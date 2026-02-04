import { useEffect, useState, useRef } from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import { View, TextInput, TouchableOpacity, Text, FlatList, StyleSheet } from 'react-native';
import io from 'socket.io-client';
import UsernameModal from '../components/UsernameModal'; // Import the new component

const socket = io('https://ununitable-unmaterialized-javon.ngrok-free.dev');

export default function ChatView() {

  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [myUsername, setMyUsername] = useState(null); // Initialize myUsername to null
  const flatListRef = useRef(null);

  // No longer generating random username or emitting 'new user' here directly

  useEffect(() => {
    socket.on('chat message', (data) => {
      setMessages(prev => [...prev, data]); // Store the full data object, not just data.message
    });

    return () => {
      socket.off('chat message');
    };

  }, []);

  useEffect(() => {
    if (flatListRef.current) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const handleUsernameSubmit = (username) => {
    setMyUsername(username);
    socket.emit('new user', username);
  };

  const sendMessage = () => {
    socket.emit('chat message', { message: message, username: myUsername });
    setMessage('');
  };

  return (
    myUsername ? (
      <SafeAreaView style={styles.container}>

        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => {
            const isMyMessage = item.username === myUsername;
            return (
              <View style={[
                styles.messageBubble,
                isMyMessage ? styles.myMessageBubble : {}
              ]}>
                <Text style={isMyMessage ? styles.myMessageText : styles.messageText}>{item.username}: {item.message}</Text>
              </View>
            );
          }}
        />

        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Escribe un mensaje"
          style={styles.input}
        />

        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendButtonText}>Enviar</Text>
        </TouchableOpacity>

      </SafeAreaView>
    ) : (
      <UsernameModal onSubmitUsername={handleUsernameSubmit} />
    )
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    padding: 10,
    backgroundColor: '#F3F3F3',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 20,
    padding: 10,
    marginTop: 10,
    marginBottom: 5,
    backgroundColor: '#FFF',
  },
  sendButton: {
    backgroundColor: '#007AFF', // iOS blue
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  messageBubble: {
    backgroundColor: '#E0E0E0',
    padding: 10,
    borderRadius: 15,
    marginVertical: 5,
    maxWidth: '80%',
    alignSelf: 'flex-start', // Default to align left
  },
  myMessageBubble: {
    backgroundColor: '#007AFF', // A different color for my messages
    alignSelf: 'flex-end', // Align right for my messages
  },
  messageText: {
    fontSize: 16,
    color: '#000',
  },
  myMessageText: {
    color: '#FFF',
  },
});