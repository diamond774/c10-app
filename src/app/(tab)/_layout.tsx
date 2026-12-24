import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons'



export default function TabLayout() {
 ;
  return (
    <Tabs screenOptions={{title:'Techcrush', tabBarStyle:{borderCurve:'circular', borderRadius:30, margin:20}}}>
        <Tabs.Screen options={{headerShown:false, title:"Dashboard", tabBarIcon:({color, size, focused})=>{{<Ionicons name={focused?"home": "home-outline"} size={size} colour={color}/>}} }} name="home"></Tabs.Screen>
        <Tabs.Screen options={{headerShown:false, title:"Profile", tabBarIcon:({color, size, focused})=>{{<Ionicons name={focused?'person': "person-outline"} size={size} colour={color}/> }} }} name="profile"></Tabs.Screen>
        <Tabs.Screen options={{headerShown:false, title:"settings" , tabBarIcon:({color, size, focused})=>{{<Ionicons name={focused?'settings': "settings-outline"} size={size} colour={color}/> }} }} name="settings"></Tabs.Screen>
    </Tabs>
  );  
}

