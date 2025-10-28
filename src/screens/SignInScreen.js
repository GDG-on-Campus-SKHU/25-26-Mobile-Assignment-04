import React from "react";
import { View, Image, StyleSheet } from "react-native";
import Input, { KeyboardTypes } from "../componets/Input";
import Button from "../componets/Button";

export default function SignInScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/logo.png")}
        style={styles.image}
        resizeMode="contain"
      />
      <Input
        title="아이디"
        placeholder="your@email.com"
        keyboardType={KeyboardTypes.EMAIL}
      />
      <Input
        title="비밀번호"
        placeholder="비밀번호"
        secureTextEntry
      />

      {/* 로그인 버튼 */}
      <Button title="로그인" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 200,
    alignItems: "center",
  },
  image: {
    width: 250,
    height: 180,
    marginBottom: 10,
  },
});
