import { StyleSheet, Text, useColorScheme, View, Image } from 'react-native';
import React from 'react';

const Themelogo = ({ ...props }) => {
  const colorScheme = useColorScheme();
  const logo =
    colorScheme === 'dark'
      ? require('../assets/balcklogo.png')
      : require('../assets/whitelogo.png');
  return <Image source={logo} {...props} />;
};

export default Themelogo;

const styles = StyleSheet.create({});
