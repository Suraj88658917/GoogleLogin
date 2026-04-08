import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'

const RegisterScreen = ({ navigation }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={styles.container}>

      <Text style={{ fontSize: 20, fontFamily: "Poppins-Bold", color: "#0797f7" }}>Register</Text>

      <TextInput
        placeholder="Enter Your Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter Your Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter Your Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity

        style={{
          backgroundColor: "#16a8fd",
          width: 120,
          alignItems: "center",
          height: 40,
          justifyContent: "center",
          borderRadius: 10,
          marginTop: 10
        }} onPress={() => navigation.navigate("LoginScreen")}>
        <Text style={{ fontSize: 15, fontFamily: "Poppins-Bold", color: "#ffffff" }}>Register</Text>
      </TouchableOpacity>

    </View>
  )
}

export default RegisterScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#7fd6f0"
  },
  input: {
    borderWidth: 1,
    width: 200,
    marginVertical: 10,
    padding: 8
  }
})