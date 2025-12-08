import { View, Text, FlatList, Pressable, ScrollView } from "react-native";
import React, { useState, useEffect } from "react";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import axios from "axios";
import { API_URL } from "../utils/api.js";

const AppsSection = ({ refreshing }) => {
  const router = useRouter();
  const [apps, setApps] = useState([]);

  const fetchApps = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/apps/all`);
      setApps(response.data);
      console.log("Fetched apps:", response.data);
    } catch (error) {
      console.error("Error fetching apps:", error);
    }
  };

  useEffect(() => {
    fetchApps();
  }, []);

  // Re-fetch when user pulls to refresh
  useEffect(() => {
    if (refreshing) {
      fetchApps();
    }
  }, [refreshing]);

    // Function to navigate to event details page
  const navigateToApptDetails = useCallback((item) => {
    router.push({
      pathname: "screens/AppDetails", // Removed the leading dot and slash
      params: { param: JSON.stringify(item) }
    });
  }, [router])

  const renderAnnouncement = ({ item }) => (
    <Pressable onPress={() => navigateToApptDetails(item)}>
      <View style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginLeft: 10,
        marginRight: 20,
        marginTop: 10,
        gap: 40,
      }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Image
            source={{ uri: item.appImage }}
            style={{ width: 60, height: 60, borderRadius: 10 }}
          />

          <View style={{ maxWidth: 180 }}>
            <Text style={{ fontWeight: "bold", fontSize: 16 }}>
              {item.name}
            </Text>
            <Text style={{ color: "gray", fontSize: 14 }} numberOfLines={1}>
              {item.slogan}
            </Text>
          </View>
        </View>

        <View style={{
          backgroundColor: "#e7e9eaff",
          paddingVertical: 6,
          paddingHorizontal: 12,
          borderRadius: 15,
          marginHorizontal: 16,
          width: 80,
          height: 30,
          alignItems: "center",
          justifyContent: "center"
        }}>
          <Text style={{ color: "#007AFF", fontWeight: "bold" }}>Get</Text>
        </View>
      </View>

      <View style={{
        height: 1,
        backgroundColor: "#ccc",
        width: "60%",
        marginLeft: "20%",
        marginTop: 5
      }} />
    </Pressable>
  );

  return (
    <ScrollView
    style={{ paddingVertical: 0, margin:0 }}
    horizontal
    showsHorizontalScrollIndicator={false}
    bounces={false}
    pagingEnabled
    >
      <FlatList
        data={apps}
        scrollEnabled={false}
        keyExtractor={(item) => item._id}
        renderItem={renderAnnouncement}
      />
      <FlatList
        data={apps}
        scrollEnabled={false}
        keyExtractor={(item) => item._id}
        renderItem={renderAnnouncement}
      />
      <FlatList
        data={apps}
        scrollEnabled={false}
        keyExtractor={(item) => item._id}
        renderItem={renderAnnouncement}
      />

    </ScrollView>
  );
};

export default AppsSection;
