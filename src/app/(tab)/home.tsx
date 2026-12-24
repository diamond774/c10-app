import { MyInput } from "@/components/MyInput";
import { useUser } from '@/store/userStore';
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home(){
    const {email, firstname, lastname} = useUser((state) => state);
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

</ScrollView>
</SafeAreaView>

    );
};