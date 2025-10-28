import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import PropTypes from "prop-types";

export const KeyboardTypes = {
  DEFAULT: "default",
  EMAIL: "email-address",
};

function Input({ title, placeholder, keyboardType , secureTextEntry }) {
  return (
    <View style={styles.container}>
      {!!title && <Text style={styles.title}>{title}</Text>}
      <TextInput
        style={styles.input}
        placeholder={placeholder ?? title}
        placeholderTextColor="#a3a3a3"
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}

Input.propTypes = {
  title: PropTypes.string.isRequired,
  placeholder: PropTypes.string,
};

export default Input;

const styles = StyleSheet.create({
  container: { 
    width: "100%", 
},
  title: { 
    fontSize: 14, 
    color: "#7b7171ff", 
    marginTop: 20,
    marginBottom: 5
},
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 42,
  },
});