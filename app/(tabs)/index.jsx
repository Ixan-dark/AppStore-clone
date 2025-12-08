import { ScrollView, Text, View, RefreshControl } from "react-native";
import { useRouter } from "expo-router";
import SafeScreen from "../../components/SafeScreen";
import { Ionicons } from '@expo/vector-icons';
import Categories from "../../components/Categories";
import Announcement from "../../components/Announcement";
import AppsSection from "../../components/AppsSection";
import { useState, useCallback } from "react";

export default function Index() {
  const router = useRouter();

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);

    // Let AppsSection know it should refresh by toggling a key
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  return (
    <SafeScreen>
      <ScrollView
        style={{ flex: 1, backgroundColor: "white" }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingLeft: 16,
          paddingRight: 16
        }}>
          <Text style={{ fontSize: 35, fontWeight: "bold" }}>Games</Text>
          <Ionicons name="person-circle-outline" size={35} color={'#007AFF'} />
        </View>

        <Categories />
        <Announcement />

        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 20 }}>
          <Text style={{ fontWeight: "bold", fontSize: 25, marginLeft: 20 }}>
            What We're Playing
          </Text>
          <Ionicons name="chevron-forward" size={20} color="gray" />
        </View>

        {/* Pass refreshing as a prop to AppsSection */}
        <AppsSection refreshing={refreshing} />
        
      </ScrollView>
    </SafeScreen>
  );
}
