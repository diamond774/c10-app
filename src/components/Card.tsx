import { myStyle } from "@/styles/main";
import { Pressable } from "react-native";
import React from "react";

interface CardProps{
    children:React.ReactNode
onPress? : () => void,
}


export const Card: React.FC<CardProps> =({children, onPress }) => {
    return (
        <Pressable onPress={onPress} style={myStyle.card}>
            {children}
        </Pressable>
    );
    };
