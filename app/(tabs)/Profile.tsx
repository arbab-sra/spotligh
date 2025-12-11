import Feather from "@expo/vector-icons/Feather";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const Profile = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState(false);
  const [about, setAbout] = useState("proglkadjfjlakklasrhabnf ammer.dev");
  const [editedAbout, setEditedAbout] = useState(about);
  const [loading, setLoading] = useState(true);
  const data = [
    {
      id: 1,
      title: "bookmark",
      image: "https://picsum.photos/id/1/200/200",
    },
    {
      id: 2,
      title: "bookmark",
      image: "https://picsum.photos/id/2/200/200",
    },
    {
      id: 3,
      title: "bookmark",
      image: "https://picsum.photos/id/3/200/200",
    },
    {
      id: 4,
      title: "bookmark",
      image: "https://picsum.photos/id/4/200/200",
    },
  ];

  const openImage = (uri) => {
    setSelectedImage(uri);
    setModalVisible(true);
  };

  const closeImage = () => {
    setSelectedImage(null);
    setModalVisible(false);
  };

  const toggleEdit = () => {
    if (editing) {
      setAbout(editedAbout);
    }
    setEditing(!editing);
  };
   useEffect(() => {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 150); // fake loading 1.5 sec, replace with actual data loading
  
      return () => clearTimeout(timer);
    }, []);
  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="90" color="green" />
      </View>
    );
  }
  return (
    <View className="wfull h-full flex-1 mt-2 bg-black">
      {/* Header */}
      <View className="hadder-container flex w-full px-4 my-2 h-[50px] flex-row justify-between items-center">
        <Text className="flex-shrink w-[10%]">
          <Feather
            onPress={() => router.back()}
            name="arrow-left"
            size={24}
            color="gray"
          />
        </Text>
        <Text className="w-[90%] text-center text-3xl text-white">
          programmer.dev
        </Text>
      </View>

      {/* Profile Image & Stats */}
      <View className="follower-container w-full h-[100px] flex-row justify-between items-center px-4">
        <View className="h-full w-[24%] rounded-full border-green-800 border-[3px]">
          <Image
            className="w-full h-full rounded-full"
            source={require("../../assets/images/arbab.png")}
          />
        </View>
        {["post", "followers", "following"].map((label) => (
          <View
            key={label}
            className="h-full w-[24%] flex-col justify-center items-center"
          >
            <Text className="text-lg font-bold text-white">1</Text>
            <Text className="text-lg opacity-60 text-white">{label}</Text>
          </View>
        ))}
      </View>

      {/* About Section */}
      <View className="about-container w-full h-[150px] my-3 p-1">
        <View className="w-full h-[70%] flex-col">
          <Text className="text-3xl px-4 text-white">programmer.dev</Text>
          {editing ? (
            <TextInput
              className="text-xl px-4 text-white border border-white rounded mt-1"
              multiline
              value={editedAbout}
              onChangeText={setEditedAbout}
            />
          ) : (
            <Text className="text-xl px-4 opacity-50 text-white">{about}</Text>
          )}
        </View>

        {/* Edit Button */}
        <TouchableOpacity
          onPress={toggleEdit}
          className={`w-[95%] mx-auto h-[30%] flex-col justify-center items-center ${
            editing ? "transparent" : "bg-green-800"
          } rounded-md`}
        >
          <Text className={`text-2xl text-white`}>
            {editing ? "Save" : "Edit"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Image Grid */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => openImage(item.image)}>
            <Image
              style={{ width: 120, height: 120 }}
              className="m-1"
              source={{ uri: item.image }}
            />
          </TouchableOpacity>
        )}
      />

      {/* Full Screen Image Modal */}
      <Modal visible={modalVisible} transparent={true}>
        <TouchableOpacity
          onPress={closeImage}
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            justifyContent: "center",
            alignItems: "center",
          }}
          activeOpacity={1}
        >
          <Image
            source={{ uri: selectedImage }}
            style={{
              width: Dimensions.get("window").width,
              height: Dimensions.get("window").height,
              resizeMode: "contain",
            }}
          />
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default Profile;
