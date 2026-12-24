import { MyInput } from "@/components/MyInput";
import { ScrollView, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile(){
    return(
<SafeAreaView>
<ScrollView>
<View>
        <MyInput title="FirstName" placeholder="enter name"/>
       <Text style={{fontSize:20}}>
            Welcome to Profile page
        </Text>
</View>

</ScrollView>
</SafeAreaView>

    );
};