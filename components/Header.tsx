import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Ionicons } from "@expo/vector-icons";
import { Colour } from '@/constants/Colour';


const Header = () => {
  return (
    <View style={styles.container}>
        <TouchableOpacity style={styles.iconButton}>
            <Ionicons name='chevron-back' size={22} color={Colour.textPrimary}/>
        </TouchableOpacity>
        <Text style={styles.title}>Today's Task</Text>
        <TouchableOpacity style={styles.iconButton}>
            <Ionicons name='notifications-outline' size={22} color={Colour.textPrimary}/>
        </TouchableOpacity>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
    container:{
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"center",
        width:"100%",
        paddingHorizontal:20,
        paddingTop:8,
        paddingBottom:12,
    },
    iconButton:{
        width:40,
        height:40,
        borderRadius:12,
        backgroundColor:Colour.surface,
        justifyContent:"center",
        alignItems:"center",
    },
    title:{
        color: Colour.textPrimary,
        fontSize: 18,
        fontWeight: "600",
    },
})