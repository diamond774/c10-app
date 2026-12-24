import { MyButton } from '@/components/MyButton';
import { MyInput } from "@/components/MyInput";
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUser } from '@/store/userStore';

const [email, setEmail] = useState('');
const [lastname, setLastname] = useState('');
const [firstname, setFirstname] = useState('');


export default function (){
//const email = useUser((state) => state.email);
//const setEmail = useUser((state) => state.setEmail);
//const firstname = useUser((state) => state.firstname);
//const setFirstname = useUser((state) => state.setFirstname);

const {email, firstname,lastname, setEmail, setFirstname, setLastname} = useUser((state) => state);

const router =useRouter();
    const handleSignin = () => {
  router.push("/(tab)/home");
 const handleGoback = () => {
  router.back();
};


    return(
<SafeAreaView>
<ScrollView>
<View>
        <MyInput value={firstname} onChangeText={(text:string) => setFirstname(text)}title="FirstName" placeholder="enter name"/>
        <MyInput value={lastname} onChangeText={(text:string) => setLastname(text)}title="LastName"placeholder="enter name"/>
        <MyInput value={email} onChangeText={(text:string) => setEmail(text)} title="Email"placeholder="enter email"/>
 <MyButton onPress={ handleSignin} title="Login"/>
 <MyButton onPress={ handleGoback} title="Goback"/>
 <Text style={{ fontSize: 26}}>Email:{email}</Text>
 <Text style={{ fontSize: 26}}> Firstname:{firstname}</Text>
 <Text style={{ fontSize: 26}}> Lastname:{lastname}</Text>
</View>

</ScrollView>
</SafeAreaView>

    );
};
}