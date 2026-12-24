import { Text, TextInput, View } from "react-native";


interface MyInputProps {
title:string
placeholder?:string;
value?:string;
onChangeText?: (text: string) => void;
}

export const MyInput = ({ title, placeholder, value, onChangeText }: MyInputProps) => {
    return (
    <View style={{margin:10, padding:20}}>
          <Text>{title}</Text>
        <TextInput onChangeText={onChangeText} value={value} secureTextEntry={true} keyboardType="number-pad" placeholder={placeholder} placeholderTextColor={"red"} style={{ borderBlockColor:"red", borderWidth: 2, minHeight:30, padding:15, borderRadius:15}}/>
        </View>
    )
};
