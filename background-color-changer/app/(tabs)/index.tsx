import React, { useState } from 'react';
import { View, Button, StyleSheet, Text } from 'react-native';

export default function ColorChangerScreen() {
  const [backgroundColor, setBackgroundColor] = useState('#FFFFFF');

  const getRandomColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  const changeColor = () => {
    const newColor = getRandomColor();
    setBackgroundColor(newColor);
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={styles.colorText}>Màu hiện tại: {backgroundColor}</Text>
      <View style={styles.colorBlock} />
      <Button title="Đổi màu" onPress={changeColor} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  colorBlock: {
    width: 200,
    height: 200,
    borderWidth: 1,
    borderColor: '#000',
    marginBottom: 20,
  },
});
