import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import React from 'react';
import { Colors } from '../constant/colors';

const Themeview = ({ style, ...props }) => {
  const colorScheem = useColorScheme();
  const theme = Colors[colorScheem] ?? Colors.light;

  return (
    <View style={[{ backgroundColor: theme.background }, style]} {...props} />
  );
};

export default Themeview;

const styles = StyleSheet.create({});
