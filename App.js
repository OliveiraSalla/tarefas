
import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from "react-native";

export default function App(){
const [peso, setPeso] = useState('');
const [altura, setAltura] = useState('');


function handleSumit(){
  const alt = altura / 100;
  const imc = peso / (alt * alt);
  
      
  if(imc < 18.6){
    alert( 'VOCÊ ESTÁ ABAIXO DO PESO!' + imc.toFixed(2));
    }else if(imc >= 18.6 && imc < 24.9){
      alert( 'PESO IDEAL!' + imc.toFixed(2));
    }else if(imc >= 18.6 && imc < 39.9){
      alert( 'LEVEMENTE ACIMA DO PESO!' + imc.toFixed(2));
    }
}
 
  return(
    <View style={styles.container}> 
    <Text style={styles.title}> Calcule Seu IMC </Text>
    
    <TextInput
    style={styles.input}
    value={peso}
    onChangeText={ (peso) => setPeso (peso) }
    placeholder="Peso (kg)"
    keyboardType="numeric"
    />

    <TextInput
    style={styles.input}
    value={altura}
    onChangeText={ (altura) => setAltura (altura) }
    placeholder="Altura (cm)"
    keyboardType="numeric"
    />

    <TouchableOpacity 
    style={styles.button}
    onPress={handleSumit}
    >
      <Text style={styles.buttonText}>Calcular</Text>
    </TouchableOpacity>

    </View>
  );
}

 const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: "#c7c7c7ff",
    justifyContent: "center",
    alignContent: "center",

 },

  title:{
    textAlign: "center", 
    margimTop: 20, 
    fontSize: 30
  },
   

input:{
  borderRadius: 14,
  backgroundColor: "#121212",
  margin: 15,
  padding: 10, 
  color: "#fff",
  fontSize: 23, 
},

button:{
  justifyContent: "center",
  alignItems: "center",
  margin: 15,
  backgroundColor: "#0a0c42ff",
  padding: 20,
  borderRadius: 20,  
},
buttonText:{
  color:"#fff",
  fontSize: 25,
}

});