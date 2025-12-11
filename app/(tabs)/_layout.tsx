import FontAwesome from "@expo/vector-icons/FontAwesome";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Tabs } from "expo-router";
import "../../global.css";
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "black",
          borderTopWidth: 0,
          height: 60,
          paddingBottom: 10,
          paddingTop: 10,
        },
        tabBarActiveTintColor: "green",
        tabBarInactiveTintColor: "gray",
      }}
    >
      <Tabs.Screen
        name="Home"
        options={{
          tabBarShowLabel: true,
          tabBarIcon: ({ color }) => (
            <FontAwesome name="home" size={23} color={color} />
          ),
          sceneStyle: { backgroundColor: "black" },
        }}
      />
      <Tabs.Screen
        name="Bookmark"
        options={{
          tabBarShowLabel: true,
          tabBarIcon: ({ color }) => (
            <FontAwesome name="bookmark" size={23} color={color} />
          ),
          sceneStyle: { backgroundColor: "black" },
        }}
      />
      <Tabs.Screen
        name="Create"
        options={{
          tabBarShowLabel: true,
          tabBarIcon: ({ color }) => (
            <AntDesign name="pluscircleo" size={24} color={color} />
          ),
          sceneStyle: { backgroundColor: "black" },
        }}
      />
      <Tabs.Screen
        name="Like"
        options={{
          tabBarShowLabel: true,
          tabBarIcon: ({ color }) => (
            <FontAwesome name="heart" size={23} color={color} />
          ),
          sceneStyle: { backgroundColor: "black" },
        }}
      />
      <Tabs.Screen
        name="Profile"
        options={{
          tabBarShowLabel: true,
          tabBarIcon: ({ color }) => (
            <FontAwesome name="user" size={23} color={color} />
          ),
          sceneStyle: { backgroundColor: "black" },
        }}
      />
    </Tabs>
  );
}
