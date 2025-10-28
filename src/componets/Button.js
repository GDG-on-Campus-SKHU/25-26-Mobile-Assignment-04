import React from "react";
import { View, Text, StyleSheet } from "react-native";

function Button({ title }) {
  return (
    <View style={styles.button}>
      <Text style={styles.text}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: 48,
    borderRadius: 10,
    backgroundColor: "#88abe1ff",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 50,
  },
  text: {
    fontSize: 15,
    fontWeight: "600",
    color: "#ffffff",
  },
});

export default Button;