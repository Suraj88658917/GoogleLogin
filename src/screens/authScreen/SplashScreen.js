import React, { useEffect } from "react";
import { View, Text } from "react-native";

const SplashScreen = ({ navigation }) => {

  useEffect(() => {
    setTimeout(() => {
      navigation.replace("LoginScreen");
    }, 2000);
  }, []);

  return (
    <View style={{flex:1 , backgroundColor:"#00bbff" , justifyContent:"center" , alignItems:"center"}}>
      <Text style={{fontSize:30 , fontFamily:"Poppins-Bold"}}>GoogleLogin</Text>
    </View>
  );
};

export default SplashScreen;