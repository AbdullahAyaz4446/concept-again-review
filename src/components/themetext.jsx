import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import React, { use } from 'react';
import { Colors } from '../constant/colors';

const Themetext = ({ style, title = false, ...props }) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;

  const textColor = title ? theme.title : theme.text;
  return <Text style={[{ color: textColor }, style]} {...props} />;
};

export default Themetext;

const styles = StyleSheet.create({});
