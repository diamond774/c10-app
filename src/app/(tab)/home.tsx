import { Card } from "@/components/Card";
import { MyButton } from "@/components/MyButton";
import { MyInput } from "@/components/MyInput";
import { useUser } from '@/store/userStore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Home(){

    const [title, setTitle] =useState ("")
    const [body, setBody] =useState ("")
    const [savedtitle, setsavedTitle] =useState ("")
    const [savedbody, setsavedBody] =useState ("")
useEffect( ()=> {
    getData();
}, []);

const getData =async () => {
       const t =  await AsyncStorage.getItem("title");
        const b = await AsyncStorage.getItem("body");
        setsavedTitle(t||'');
        setsavedBody(b||'')
     }

    const {email, firstname, lastname} = useUser((state) => state);
    const handleSave =async () =>{
        await AsyncStorage.setItem("title", title);
        await AsyncStorage.setItem("body", body);
        alert("item saved");
        getData();
        setBody('');
        setTitle('')
    }
    return(
<SafeAreaView>
<ScrollView>
<View>
        <MyInput title="FirstName" placeholder="enter name"/>
        <Text style={{fontSize:24}}>
            Welcome to Home page {firstname} {lastname}
        </Text>
         <Text style={{fontSize:24}}>
            Your email is: {email}
        </Text>

</View>
<View>
     <MyInput value={title} onChangeText={(text:string) => setTitle(text)}title="Title" placeholder="enter title..."/>
        <MyInput value={body} onChangeText={(text:string) => setBody(text)}title="Body" placeholder="enter body..."/>
            <MyButton onPress={ handleSave} title="Save"/>
</View>
<View>
    <Card>
        <Text> title:{savedtitle} </Text>
         <Text> body:{savedbody} </Text>
    </Card>
</View>
</ScrollView>
</SafeAreaView>

    );
};