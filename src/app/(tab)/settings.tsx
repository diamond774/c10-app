import { MyInput } from "@/components/MyInput";
import { ScrollView, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Settings(){
    return(
<SafeAreaView>
<ScrollView>
<View>
        <MyInput title="FirstName" placeholder="enter name"/>
        <Text style={{fontSize:20}}>
            Welcome to Settings page
        </Text>

</View>

</ScrollView>
</SafeAreaView>

    );
};