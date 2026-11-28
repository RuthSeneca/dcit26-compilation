
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet
} from 'react-native';

export default function App() {

  const [input, setInput] = useState('');

  const [items, setItems] = useState([]);

  const addItem = () => {
    if (input.trim() !== '') {
      setItems([...items, input.trim()]);
      setInput('');
    }
  };

  return (
    <View style={styles.container}>

      {}
      <View style={styles.inputContainer}>

        <TextInput
          style={styles.input}
          placeholder="Enter Item"
          value={input}
          onChangeText={setInput}
        />

        <Button
          title="ADD"
          onPress={addItem}
        />

      </View>

      {}
      <FlatList
        data={items}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.item}>
            <Text style={styles.itemText}>
              {item}
            </Text>
          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    paddingTop: 50,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },

  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#AAAAAA',
    paddingHorizontal: 8,
    backgroundColor: '#FFFFFF',
    fontSize: 14,
  },

  item: {
    backgroundColor: '#808080',
    padding: 12,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: '#555555',
    borderRadius: 3,
  },

  itemText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },

});
