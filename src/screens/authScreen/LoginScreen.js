import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={styles.container}>


      <Text style={{ fontSize: 20, fontFamily: "Poppins-Bold", color: "#0797f7" }}>Login</Text>


      <TextInput
        placeholder=" Enter Your Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder=" Enter your Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity style={{
        backgroundColor: "#16a8fd",
        width: 90,
        alignItems: "center",
        height: 40,
        justifyContent: "center",
        borderRadius: 10
      }}
        onPress={() => navigation.navigate("HomeScreen")}>
        <Text style={{ fontSize: 15, fontFamily: "Poppins-Bold", color: "#ffffff" }}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: "#16a8fd",
          width: 120,
          alignItems: "center",
          height: 40,
          justifyContent: "center",
          borderRadius: 10,
          marginTop: 10
        }}
        onPress={() => navigation.navigate("RegisterScreen")}>
        <Text style={{ fontSize: 15, fontFamily: "Poppins-Bold", color: "#ffffff" }}>Go to Register</Text>
      </TouchableOpacity>

    </View>
  )
}

export default LoginScreen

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
    padding: 8,
    backgroundColor: "#ffffff",
    paddingHorizontal: 10
  }
})