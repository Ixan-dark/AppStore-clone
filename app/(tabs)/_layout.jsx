import { Ionicons } from "@expo/vector-icons";
import {Tabs} from "expo-router";

export default function TabLayout() {
  return <Tabs 
      screenOptions={{
        headerShown:false
      }}
      headerShadowVisible={false}
  
 >

  <Tabs.Screen name="index"
  options={{
    title:"Home",
    tabBarIcon:({ color, size }) => (<Ionicons name="rocket" color={color} size={size} />)
  }}

  />

    <Tabs.Screen name="create"
  options={{
    title:"Create",
    tabBarIcon:({ color, size }) => (<Ionicons name="add-circle-outline" color={color} size={size} />)
  }}

  />

    <Tabs.Screen name="profile"
  options={{
    title:"Profile",
    tabBarIcon:({ color, size }) => (<Ionicons name="person-outline" color={color} size={size} />)
  }}

  />
  </Tabs>
}