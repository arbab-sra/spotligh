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
  TouchableOpacity,
  View,
} from "react-native";
const Bookmark = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const data = [
    {
      id: 1,
      title: "bookmark",
      image: "https://picsum.photos/id/12/200/200",
    },
    {
      id: 2,
      title: "bookmark",
      image: "https://picsum.photos/id/22/200/200",
    },
    {
      id: 3,
      title: "bookmark",
      image: "https://picsum.photos/id/35/200/200",
    },
    {
      id: 4,
      title: "bookmark",
      image: "https://picsum.photos/id/48/200/200",
    },
  ];
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 150); // fake loading 1.5 sec, replace with actual data loading

    return () => clearTimeout(timer);
  }, []);
  const openImage = (uri) => {
    setSelectedImage(uri);
    setModalVisible(true);
  };

  const closeImage = () => {
    setSelectedImage(null);
    setModalVisible(false);
  };
  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="90" color="green" />
      </View>
    );
  }
  return (
    <View className="flex-1  bg-black w-full h-full">
      <View className=" flex w-full px-4 h-[50px] flex-row justify-between items-center">
        <Feather
          onPress={() => router.back()}
          name="arrow-left"
          size={24}
          color="gray"
        />
        <Text className="w-[90%] text-center text-3xl text-white">
          Bookmarks
        </Text>
      </View>
      <View className="w-full h-full  flex justify-center items-center">
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          numColumns={3}
          renderItem={({ item }) => (
            <TouchableOpacity
              className="m-3  flex justify-center items-center"
              onPress={() => openImage(item.image)}
            >
              <Image
                onError={() => console.log("object")}
                className="w-[110px] h-[110px]"
                source={{ uri: item.image }}
                style={{
                  resizeMode: "contain",
                }}
              />
            </TouchableOpacity>
          )}
        />
      </View>
      {/* Full-screen modal */}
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

export default Bookmark;
