import React, { useState } from 'react';
import { Text, ScrollView, TouchableOpacity, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import styles from  "../assets/styles/filter.styles.js"
import COLORS from "../constants/colors.js"

const Categories = () => {

  const categoryOptions = ['All', 'Action', 'Adventure', 'Puzzle', 'Strategy', 'RPG', 'Sports', 'Multiplayer'];

  const params = useLocalSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(params.filter || 'All');



  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 8, paddingHorizontal: 10, }}
      style={{height:50,paddingLeft:16, }}
    >
      {categoryOptions.map((item, index) => (
        <TouchableOpacity
          key={index}
          
          style={[
            styles.filterButton, {height:35, },
           
            {
              backgroundColor:
              COLORS.filter,
              borderColor: COLORS.primaryLight,
              
            },
  


          ]}
        >
          <Text
            style={[
              styles.filterText,
              { height: 20, },
              {
                color: COLORS.black,
                fontFamily: "Inter_18pt-Bold" 
              },   ,
            ]}
          >
            {item}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default Categories;
