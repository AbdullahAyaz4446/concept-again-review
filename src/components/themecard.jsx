import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import React from 'react';
import { Colors } from '../constant/colors';

const Themecard = ({ style, ...props }) => {
  const colorScheem = useColorScheme();
  const theme = Colors[colorScheem] ?? Colors.light;

  return (
    <View
      style={[{ backgroundColor: theme.backgroundColor }, style, style.card]}
      {...props}
    />
  );
};

export default Themecard;

const styles = StyleSheet.create({
  card: {
    borderRadius: 5,
    padding: 20,
  },
});
