import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function addCharacter({ addCharacter }) {
  return (
    <TouchableOpacity style={styles.button} onPress={addCharacter}>
              <Text style={styles.buttonText}>⚔️</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#58180D",
    padding: 15,
    borderRadius: 8,
    marginLeft: 10,
    justifyContent: "center",
    alignItems: "center",
    width: 50,
    borderWidth: 2,
    borderColor: "#E69A28",
},
buttonText: {
    color: "#E69A28",
    fontSize: 18,   
    fontWeight: "bold",
},
});