import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Man from "./src/assets/image/man.svg";

const App = () => {
  return (
    <View style={styles.container}>
      <Text style={{fontSize:40 , fontFamily:"Poppins-Bold"}}>App</Text>
      <Man width={90} height={90}/>
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container:{
    flex:1 ,
     backgroundColor:"pink" ,
     justifyContent:"Center",
    
  }
})