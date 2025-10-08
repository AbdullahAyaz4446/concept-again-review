import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Themeview from '../../../components/themeview';
import Spacer from '../../../components/spacer';
import Themetext from '../../../components/themetext';
import { Colors } from '../../../constant/colors';
import Themebutton from '../../../components/themebutton';

const Register = () => {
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
        Register to the account
      </Themetext>
      <Spacer />
      <Themebutton onPress={handleSubmit}>
        <Themetext title={true} style={{ textAlign: 'center' }}>
          Register
        </Themetext>
      </Themebutton>
      <Spacer height={100} />
      <Link href={'./login'}>
        <Themetext style={{ textAlign: 'center' }}>Login Instead</Themetext>
      </Link>
    </Themeview>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
  },
});
