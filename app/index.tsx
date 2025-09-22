import React, { useState } from "react";
import { StyleSheet, View, Image, Text, TouchableOpacity, TextInput } from "react-native";
import { Link, router} from "expo-router";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

import InputBox from "@/Components/InputBox";


const welcomeImage = require('@/assets/images/doctor-removebg-preview.png')

export default function App() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const handleForgotPassword = () => {
    console.log("forgot Password !!")
  };
  const handleLogin = () => {
    console.log("logging in ...");
    router.push("./home")

  }
  const handleCreateAccount = () =>{
    console.log("Creating account ...")
  }
  return (
    <View style={styles.container}>
      <View style={[{backgroundColor: "#03045E"}, styles.circle1]}></View>
      <View style={[{backgroundColor: "#0077B6"}, styles.circle2]}></View>
      <Image source={welcomeImage} style={styles.image} />
      <Text style={styles.welcome}>Welcome, Doctor</Text>

      <InputBox color="#03045E" icon="user-alt" label="username or email" />
      
      <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="password"
              placeholderTextColor="#9ca3af"
              secureTextEntry={!isPasswordVisible}
            />
            <TouchableOpacity
              onPress={() => setIsPasswordVisible(!isPasswordVisible)}
              style={styles.inputIcon}
            >
              <FontAwesome5
                name={isPasswordVisible ? "eye-slash" : "eye"}
                size={20}
                color="#03045E"
              />
            </TouchableOpacity>
          </View>
      <TouchableOpacity onPress={handleForgotPassword} style={styles.forgotPasswordContainer}>
        <Text style={styles.forgotPasswordText}>Forgot password ?</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>Log in</Text>
      </TouchableOpacity>
      <View style={styles.createAccountContainer}>
        <Text style={styles.createAccountText}>Don&apos; t have an account yet ? </Text>
        <TouchableOpacity onPress={handleCreateAccount}>
          <Link href='/signup' style={styles.createAccountLink}>Create one</Link>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal:40
  },
  image: {
    width: 173,
    height: 158,
  },
  circle1:{
    height: 338,
    width: 338,
    borderRadius: 170,
    position: "absolute",
    top: -120,
    left: -120
  },
  circle2:{
    height: 338,
    width: 338,
    borderRadius: 170,
    position: "absolute",
    top: -200,
    left: 120
  },
  welcome:{
    fontSize: 24,
    fontWeight: 600,
  },
  forgotPasswordContainer: {
    alignSelf: 'flex-start',
    marginBottom: 30,
    paddingLeft: 20,
  },
  forgotPasswordText: {
    color: '#1e3a8a',
    fontSize: 14,
    fontWeight: '500',
  },
   loginButton: {
    backgroundColor: '#00D0FF',
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 60,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  loginButtonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '600',
  },
  createAccountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  createAccountText: {
    color: '#756A6A',
    fontSize: 14,
  },
  createAccountLink: {
    color: '#03045E',
    fontSize: 14,
    fontWeight: '600',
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
});
