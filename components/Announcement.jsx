import { Image } from 'expo-image'
import React from 'react'
import { FlatList, Text, View } from 'react-native'
import img1 from "../assets/images/Slide.jpg"
import img2 from "../assets/images/Slide2.jpg"
import img3 from "../assets/images/Slide3.jpg"
import COLORS from '../constants/colors.js'

import styles from "../assets/styles/announcement.styles.js"

const Announcement = () => {

    {/* Sample data for announcements */}
    const announcements = [
        {
           id:'1',
           title:'FROM THE EDITORS',
           desc:'Anouncing the 2025 App',
           award:' Store Awards',
           image:img1
        },
         {
           id:'2',
           title:'APP STORE AWARDS',
           desc:'POKEMON TCG POCKET',
           award:'IPhone Game of the year',
           image:img2
        },

         {
           id:'3',
           title:'APP STORE AWARDS',
           desc:'Dredge',
           award:'IPad Game of the year',
           image:img3
        },
        
    ];

    const renderAnnouncement = ({ item }) => (
<View style={{display:"flex", flexDirection:"column", marginRight:5, marginTop:15,}}>
         <View style={{display:"flex", flexDirection:"column",paddingLeft:16,}}>
        <Text style={{color:'#007AFF', fontWeight:'bold'}} >{item.title}</Text>
        <Text style={{fontSize:24,}} >{item.desc}</Text>
        <Text style={{fontSize:24,}}>{item.award}</Text>
       </View>
      <View style={styles.announcementCardContainer}>
        <View style={styles.featuredImageContainer}>
          <Image 
            source={item.image}
            contentFit='cover'
            style={styles.eventImage}
            transition={300}
          />
        </View>
        
      </View>
      </View>
    );
  
  return (
  <FlatList
   data={announcements}
    horizontal
    showsHorizontalScrollIndicator={false}
    keyExtractor={(item) => item.id}
    renderItem={renderAnnouncement}
    pagingEnabled
  />
  )
}

export default Announcement