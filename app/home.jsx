import { View, Text,StyleSheet,Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import robot from '../assets/images/app/robot.png'

const Home = () => {
  return (
    <SafeAreaView style={style.container}>
        <Image source={robot} style={style.image}/>
      <Text>Home Screen</Text>
    </SafeAreaView>
  )
}

const style=StyleSheet.create({
    container:{
        flex:1,
        padding:20,
        justifyContent:'center',
        alignItems:'center',
        gap:20
    },
    image:{
        height:'300',
        resizeMode:'contain',
        width:'300',
        backgroundColor:'red'
    }
})

export default Home