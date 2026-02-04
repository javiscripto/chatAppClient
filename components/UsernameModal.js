import React, { useState } from 'react';
import { Modal, View, Text, TextInput, Button, StyleSheet } from 'react-native';

const UsernameModal = ({ onSubmitUsername }) => {
  const [username, setUsername] = useState('');

  const handleSubmit = () => {
    if (username.trim() !== '') {
      onSubmitUsername(username.trim());
    } else {
      // Optional: alert the user to enter a username
      alert('Please enter a username');
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={true} // Always visible until username is set
      onRequestClose={() => {
        // This is for Android back button handling, can be ignored for now
      }}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalText}>Enter Your Username</Text>
          <TextInput
            style={styles.input}
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
            onSubmitEditing={handleSubmit} // Submit on keyboard "done"
          />
          <Button title="Start Chatting" onPress={handleSubmit} />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 10,
    padding: 10,
    width: 200,
    marginBottom: 15,
  },
});

export default UsernameModal;