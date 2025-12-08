import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'
import { Button } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Dimensions } from 'react-native'
import {useLocalSearchParams} from "expo-router"
import { useState } from 'react'

const { width } = Dimensions.get('window');

const AppDetails = () => {

 

const SCREENSHOTS = [
  "https://apktodo.io/uploads/2025/4/subway-surfers-apk-1.jpg",
  "https://apktodo.io/uploads/2025/4/subway-surfers-8.jpg",
  "https://apktodo.io/uploads/2025/4/subway-surfers-mobile.jpg",
];

  const { param } = useLocalSearchParams();
  const appParam = param ? JSON.parse(param) : null;
  console.log('this param',appParam);
  return (
   <ScrollView>
    <Image
      source="https://hotgames.io/data/image/game/subwaysurfers1.png"
      style={{ width: '100%', height: 220  }}
      contentFit="cover"

    />


    {/* App Icon and Title Section */}
    <View style={{display:"flex", flexDirection:"row", alignItems:"center", marginTop:16, marginBottom:16,}}>

            {/* App Icon */}
         <View>
            <Image
              source="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu-woI4vfyEx49fhFH_DXMCkF07mS2km9jfQ&s"
              style={{ width: 100, height: 100, borderRadius: 20, marginLeft:16, borderWidth:1, borderColor:"#ccc" }}
              contentFit="cover"
            />
         </View>
            {/* Title and Developer */}
            <View style={{display:"flex", flexDirection:"column", marginLeft:16,}}>
              <Text style={{fontSize:24, fontWeight:"bold"}}>Subway Surfers</Text>
              <Text style={{fontSize:16, color:"#555", marginTop:4,}}>Kiloo Games</Text>

              
              <View style={{display:"flex", flexDirection:"row", alignItems:"center", gap:10, marginTop:8,}}>
                <TouchableOpacity
                style={{
                  marginTop:10,
                  backgroundColor:"#007AFF",
                  paddingVertical:8,
                  paddingHorizontal:16,
                  borderRadius:15,
                  width:80,
                  alignItems:"center",
                  justifyContent:"center",
                  display:"flex",
                  flexDirection:"row",
                }}
              >
                <Text style={{color:"white", fontSize:16, fontWeight:"bold"}}>Get</Text>
                
              </TouchableOpacity>
              <Text>In-App{"\n"} Purchases</Text>
              </View>
            </View>

            <Ionicons name="share-outline" size={30} color="#007AFF" style={{position:"absolute", right:16, bottom:16}}/>

    </View>

    <View style={{height:1, backgroundColor:"#ccc", marginHorizontal:16}}/>

    {/* Info Section */}
    <ScrollView horizontal={true} style={{marginTop:3, marginBottom:16, paddingLeft:16,}} showsHorizontalScrollIndicator={false}>
        {/* Ratings Section */}

        <View style={{display:"flex", flexDirection:"column",  gap:6, padding:16}}> 
       <Text style={{fontSize:16, color:"#555", fontWeight:"bold"}}>
         35k Ratings
       </Text>
       <Text style={{fontSize:25, fontWeight:"bold",color:"#555"}}>4.5</Text>
        <View style={{display:"flex", flexDirection:"row", gap:1, }}>
       <Ionicons name="star-outline" size={16} color="gray" />
       <Ionicons name="star-outline" size={16} color="gray" />
       <Ionicons name="star-outline" size={16} color="gray" />
       <Ionicons name="star-outline" size={16} color="gray" />
       <Ionicons name="star-outline" size={16} color="gray" />
        </View>
    </View>
    <View style={{height:60,width:1, backgroundColor:"#ccc", marginHorizontal:5}}/>
    

    {/*Age*/}
        <View style={{display:"flex", flexDirection:"column",  gap:6, padding:16}}> 
       <Text style={{fontSize:16, color:"#555", fontWeight:"bold"}}>
         AGE
       </Text>
       <Text style={{fontSize:25, fontWeight:"bold",color:"#555"}}>12+</Text>
        <Text>Years Old</Text>
       
    </View>
    <View style={{height:60,width:1, backgroundColor:"#ccc", marginHorizontal:5}}/>
    
    {/* Ratings Section */}
        <View style={{display:"flex", flexDirection:"column",  gap:6, padding:16}}> 
       <Text style={{fontSize:16, color:"#555", fontWeight:"bold"}}>
        CHART
       </Text>
       <Text style={{fontSize:25, fontWeight:"bold",color:"#555"}}>No.1</Text>
       <Text>Adventure</Text>
       
    </View>
    <View style={{height:60,width:1, backgroundColor:"#ccc", marginHorizontal:5}}/>
    
    {/* Ratings Section */}
        <View style={{display:"flex", flexDirection:"column",  gap:6, padding:16}}> 
       <Text style={{fontSize:16, color:"#555", fontWeight:"bold"}}>
         DEVELOPER
       </Text>
       <Text style={{fontSize:25, fontWeight:"bold",color:"#555"}}>SYBO</Text>
        <Text>Sybo Games Aps</Text>
       
     </View>
     <View style={{height:60,width:1, backgroundColor:"#ccc", marginHorizontal:5}}/>

     {/* Ratings Section */}
        <View style={{display:"flex", flexDirection:"column",  gap:6, padding:16}}> 
       <Text style={{fontSize:16, color:"#555", fontWeight:"bold"}}>
       LANGUAGE
       </Text>
       <Text style={{ffontSize:25, fontWeight:"bold"}}>ENG</Text>
        <Text>+13 More</Text>
       
     </View>
     <View style={{height:60,width:1, backgroundColor:"#ccc", marginHorizontal:5}}/>

     {/* Ratings Section */}
        <View style={{display:"flex", flexDirection:"column",  gap:6, padding:16}}> 
       <Text style={{fontSize:16, color:"#555", fontWeight:"bold"}}>
        SIZE
       </Text>
       <Text style={{fontSize:25, fontWeight:"bold",color:"#555"}}>346.3</Text>
        <Text>MB</Text>
       
     </View>
     <View style={{height:60,width:1, backgroundColor:"#ccc", marginHorizontal:5}}/>
     
    </ScrollView>


{/* PREVIEW / SCREENSHOTS */}
      <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 10 }}>Preview</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {SCREENSHOTS.map((s, i) => (
          <Image key={i} source={{ uri: s }} style={{
    width: width * 0.65,
    height: width * 1.2,
    borderRadius: 20,
    marginRight: 14,
  }} />
        ))}
      </ScrollView>


      {/* WHAT’S NEW */}
      <View style={{ padding: 16 }}>
        <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 10 }}>What’s New</Text>
        <Text style={{ fontSize: 16, fontWeight: "600", marginBottom: 6 }}>Version 10.97</Text>
        <Text style={{ fontSize: 15, color: "#333", lineHeight: 22 }}>
          We improved stability, performance and fixed small bugs to give you
          the best Evernote experience.
        </Text>
      </View>

      {/* DESCRIPTION */}
      <View style={{ padding: 16 }}>
        <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 10 }}>Description</Text>
        <Text style={{ fontSize: 15, color: "#444", lineHeight: 23 }}>
          Evernote helps you capture ideas and find them fast. Write notes,
          organize your life, and sync everything across your devices so you
          never forget anything important.
        </Text>
      </View>

      {/* DEVELOPER */}
      <View style={{ padding: 16 }}>
        <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 10 }}>Developer</Text>
        <View style={{
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  }}>
          <Text style={{ fontSize: 15 }}>Developer Website</Text>
        </View>
        <View style={{
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  }}>
          <Text style={{ fontSize: 15 }}>Privacy Policy</Text>
        </View>
      </View>



   </ScrollView>)
}

export default AppDetails