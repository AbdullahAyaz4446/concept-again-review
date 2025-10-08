import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Themeview from '../../../components/themeview';
import Spacer from '../../../components/spacer';
import Themetext from '../../../components/themetext';
import { Colors } from '../../../constant/colors';
import Themebutton from '../../../components/themebutton';

const Login = () => {
  const handleSubmit = () => {
    try {
      console.log('form is Submited');
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <Themeview style={styles.container}>
      <Spacer />
      <Themetext title={true} style={styles.title}>
        Login to the account
      </Themetext>
      <Spacer />
      <Themebutton onPress={handleSubmit}>
        <Themetext title={true} style={{ textAlign: 'center' }}>
          Log In
        </Themetext>
      </Themebutton>
      <Spacer height={100} />
      <Link href={'./register'}>
        <Themetext style={{ textAlign: 'center' }}>Register Instead</Themetext>
      </Link>
    </Themeview>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
  },
  btn: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 5,
  },
  pressed: {
    opacity: 0.7,
  },
});
