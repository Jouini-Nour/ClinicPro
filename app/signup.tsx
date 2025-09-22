import { View, Text, StyleSheet, Dimensions, TouchableOpacity, TextInput } from 'react-native';
import InputBox from '@/Components/InputBox';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from 'react';
import { router } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function Signup() {
  const [passwordIsVisible, setPasswordIsVisible]= useState(false);
  
  const handlesignup = () => {
    console.log("Signup")
  }
  const handleGoogleSignUp = () => {
    console.log("Google Signup")
  }

  return (
    <View style={styles.container}>
      <View style={styles.content} >
        <Text style={styles.signupText}>Sign up</Text>
        <InputBox color="#03045E" icon="user-alt" label="username" />
        <InputBox color="#03045E" icon="envelope" label="email" />
        <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="password"
              placeholderTextColor="#9ca3af"
              secureTextEntry={!passwordIsVisible}
            />
            <TouchableOpacity
              onPress={() => setPasswordIsVisible(!passwordIsVisible)}
              style={styles.inputIcon}
            >
              <FontAwesome5
                name={passwordIsVisible ? "eye-slash" : "eye"}
                size={20}
                color="#03045E"
              />
            </TouchableOpacity>
          </View>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="confirm Password"
              placeholderTextColor="#9ca3af"
              secureTextEntry={!passwordIsVisible}
            />
            <TouchableOpacity
              onPress={() => setPasswordIsVisible(!passwordIsVisible)}
              style={styles.inputIcon}
            >
              <FontAwesome5
                name={passwordIsVisible ? "eye-slash" : "eye"}
                size={20}
                color="#03045E"
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.signupButton} onPress={handlesignup}>
            <Text style={styles.signupButtonText}>Sign up</Text>
          </TouchableOpacity>
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account? </Text>
              <TouchableOpacity onPress={()=> router.back()}>
                <Text style={styles.loginLink}>Log in</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dividerContainer}>
        <View style={styles.dividerLine} />
        <Text style={styles.orText}>or</Text>
        <View style={styles.dividerLine} />
      </View>
      
      {/* Google Sign Up Button */}
      <TouchableOpacity style={styles.googleButton} onPress={handleGoogleSignUp}>
        <FontAwesome5 style={styles.googleIcon} name="google" />
        <Text style={styles.googleButtonText}>Sign up with Google</Text>
      </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: -40
  },
  content: {
    flex: 1,
    paddingHorizontal: 40,
    paddingTop: height * 0.10,
    alignItems: 'center',
  },
  signupText: {
    fontSize: 45,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 40
  },
  inputContainer:{
        width: '100%',
        marginBottom: 20,
        position: 'relative',
        marginTop:20
    },
    input:{
        backgroundColor: '#D9D9D9',
        borderRadius: 25,
        paddingHorizontal: 20,
        paddingVertical: 15,
        fontSize: 16,
        paddingRight: 50,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
        height: 55
    },
    inputIcon: {
        position: 'absolute',
        right: 20,
        top: 17,
    },
    signupButton: {
    backgroundColor: '#00D0FF',
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 60,
    marginBottom: 30,
    marginTop: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  signupButtonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '600',
  },
  loginContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loginText: {
    color: '#756A6A',
    fontSize: 14,
  },
  loginLink: {
    color: '#03045E',
    fontSize: 14,
    fontWeight: '600',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(117, 106, 106)',
  },
  orText: {
    color: '#756A6A',
    fontSize: 14,
    paddingHorizontal: 15,
    backgroundColor: 'transparent',
  },
  googleButton: {
    backgroundColor: '#CAF0F8',
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  googleIcon: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginRight: 12,
    backgroundColor: 'transparent',
    borderRadius: 12,
    width: 24,
    height: 24,
    textAlign: 'center',
    lineHeight: 24,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  googleButtonText: {
    color: '#1f2937',
    fontSize: 16,
    fontWeight: '500',
  },
});
