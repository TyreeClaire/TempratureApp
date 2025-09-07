import { StatusBar } from 'expo-status-bar';
import { ImageBackground, StyleSheet, Text, View, } from 'react-native';
import {SafeAreaProvider,SafeAreaView} from 'react-native-safe-area-context'
import hotBackground from './assets/hot.png'
import coldBackground from './assets/cold.png'
import { Input } from './components/input';
import { useEffect, useState } from 'react';
import {DisplayTemprature} from './components/DisplayTemprature.jsx';
import { convertTempratureTo,getOppositeUnit,isCold } from './utils/temprature.js';
import {ButtonConvert} from "./components/ButtonConvert/ButtonConvert.jsx"


export default function App() {

  const [inputValue,setInputValue] = useState(0)
  const [currentUnit,setCurrentUnit] = useState("°C")
  const [currentBackground,setCurrentBackground] = useState(coldBackground) 
  const opposteUnit = getOppositeUnit(currentUnit)



  function getConvertedTemp(){
    if(isNaN(inputValue)){
        return "";
    }else{
        return convertTempratureTo(inputValue,opposteUnit).toFixed(1)
    }
    
  }

  useEffect(() =>{if(isCold(inputValue,currentUnit)){setCurrentBackground(coldBackground)} else{setCurrentBackground(hotBackground)}},[inputValue,currentUnit])

  return (
    <>
    <ImageBackground style= {styles.backgroundImg}  source={currentBackground}>
    <SafeAreaProvider>
      <SafeAreaView style={styles.root}>

        <View style= {styles.workspace}>
          <DisplayTemprature temprature={getConvertedTemp()} unit={currentUnit}/>    
         <Input onChange={setInputValue} defaultValue={0} unit={currentUnit}></Input>
         
         <ButtonConvert onPress={() =>{setCurrentUnit(opposteUnit)}} unit={opposteUnit}/>

        </View>
      </SafeAreaView>
    </SafeAreaProvider>
    </ImageBackground>
    </>
  );
}

const styles = StyleSheet.create({
  root:{
    flex:1,
    justifyContent:"center"
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  workspace:{
    height:450,
    alignItems:"center",
    justifyContent:"space-evenly"
  },
  backgroundImg:{
    height:"100%"
  }
});
