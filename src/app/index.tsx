import { Card } from '@/components/Card';
import { MyButton } from '@/components/MyButton';
import { MyInput } from '@/components/MyInput';
import { myStyle } from '@/styles/main';
import { useRouter } from 'expo-router';
import { Image, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
const router =useRouter();

  const handleCard = ()=> {
  alert('card pressed');
};
const handleSignin = () => {
  router.push("/signin");
};

  return (
      <SafeAreaView>
        <ScrollView>
          <ScrollView  style={{maxHeight:200}}horizontal>
        <Card onPress={handleCard}>
          <Text> Goodbye </Text>
          <Text> Goodbye </Text>
          <Text> Goodbye </Text>
        </Card>

        <MyButton onPress={ handleSignin} title="Signin"/>
        
        <Card>
            <Text> Goodbye </Text>
         </Card>
        <MyButton title="login"/>
        <Card>
          <Text> Goodbye </Text>
        </Card>
        <Card>
          <Text> Goodbye </Text>
        </Card>
        <ScrollView>
        <View style={{flex:1, justifyContent: 'center', alignItems: 'center'}}>
          <Image 
          source={require("@/assets/images/tutorial-web.png")}
          style={myStyle.imag}
          />
          <Image 
          source={{
           uri: "https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp"
          }}
          style={myStyle.imag}
          />
        </View>
        </ScrollView>
        </ScrollView>

        <View style={{margin:10, padding:20}}>
          <Text>First Name</Text>
        <TextInput secureTextEntry={true} keyboardType="number-pad" placeholder="Enter name..." placeholderTextColor={"red"} style={{ borderBlockColor:"red", borderWidth: 2, minHeight:30, padding:15, borderRadius:15}}/>
        </View>
        <View>
        <MyInput title="FirstName" placeholder="enter name"/>
        <MyInput title="LastName"placeholder="enter name"/>
        <MyInput title="Email"placeholder="enter email"/>
        </View>
        </ScrollView>
      </SafeAreaView>
     );
}


