import { myStyle } from "@/styles/main"
import { Pressable, Text } from "react-native"

interface MyButtonProps {
title:string
onPress?: ()=> void
}


export const MyButton = ({title, onPress}:MyButtonProps)=>{
    return(
        <Pressable onPress={onPress} style={myStyle.button}>
<Text style={myStyle.button}>
    {title}
</Text>
        </Pressable>
    )
}