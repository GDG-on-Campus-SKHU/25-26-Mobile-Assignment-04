// components/InputComponent.js
import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

// placeholder와 isPassword를 props로 받습니다
const InputComponent = ({ placeholder, isPassword }) => {
  return (
    <View style={styles.container}>
      <TextInput 
        style={styles.input}
        placeholder={placeholder} // 힌트: '이메일' 또는 '비밀번호'
        secureTextEntry={isPassword} // true면 비밀번호 숨김
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '80%', // 너비
    marginBottom: 15, // 인풋 사이 간격
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
  }
});

export default InputComponent;