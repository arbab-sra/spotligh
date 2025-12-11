import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const Home = () => {
  const higlight = true;
  const [selectedImage, setSelectedImage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState([
    {
      id: 1,
      name: "John Doe",
      image: "https://picsum.photos/id/29/200/300",
      like: 3,
      time: "1d",
    },
    {
      id: 2,
      name: "Jane Doe",
      image: "https://picsum.photos/id/22/200/300",
      like: 33,
      time: "1y",
    },
    {
      id: 3,
      name: "Bob Smith",
      image: "https://picsum.photos/id/13/200/300",
      like: 20,
      time: "1min",
    },
    {
      id: 4,
      name: "Alice Smith",
      image: "https://picsum.photos/id/24/200/300",
      like: 2,
      time: "1h",
    },
    {
      id: 5,
      name: "John Smith",
      image: "https://picsum.photos/id/57/200/300",
      like: 1,
      time: "1w",
    },
  ]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);

    // Simulate API call
    setTimeout(() => {
      // Add new data or refetch from API here
      setData((prev) => [
        {
          id: 6,
          name: "John Doe",
          image: "https://picsum.photos/id/29/200/300",
          like: 3,
          time: "1d",
        },
        ...prev,
      ]);
      setRefreshing(false);
    }, 1500);
  }, []);
  const openImage = (uri) => {
    setSelectedImage(uri);
    setModalVisible(true);
  };

  const closeImage = () => {
    setModalVisible(false);
    setSelectedImage(null);
  };

  const Storyrander = (data: any) => {
    return (
      <TouchableOpacity
        onPress={() => console.log("object")}
        className={`flex flex-row justify-center w-[92px] h-[92px] items-center rounded-full my-2  mx-3  border-green-800 ${
          higlight ? " border-[3px]" : ""
        } `}
      >
        <Image
          key={data.data.id}
          className="w-[95%] h-[95%] rounded-full"
          source={{
            uri: data.data.image,
          }}
        ></Image>
      </TouchableOpacity>
    );
  };
  const Postrander = ({ data }) => {
    return (
      <View className=" main-container h-[570px] flex-col  my-2 mt-4 ">
        <View className="hadder-container my-3 h-[50px]  flex-row justify-between items-center px-4">
          <View className="w-[90%] flex-row gap-4 justify-self-center items-center h-full ">
            <Image
              className="w-[50px] h-full rounded-full"
              source={{
                uri: data.image,
              }}
            ></Image>
            <TouchableOpacity
              onPress={() => {
                router.navigate(`/detail/${data.id}`);
              }}
              className="text-lg font-bold text-white"
            >
              <Text className="text-white text-lg">{data.name}</Text>
            </TouchableOpacity>
          </View>
          <View className="w-[10%] h-full  flex justify-center items-center">
            <TouchableOpacity
              color={"transparent"}
              onPress={() => {
                console.log("object");
              }}
            >
              <Text>
                <FontAwesome name="ellipsis-v" size={24} color={"white"} />
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="body-container w-[98%] h-[430px]  mx-auto">
          <TouchableOpacity onPress={() => openImage(data.image)}>
            <Image
              className="w-full h-full"
              source={{ uri: data.image }}
              resizeMode="cover"
            />
          </TouchableOpacity>
        </View>

        <View className="likes-container w-full h-[40px] border  flex-row justify-between items-center px-4">
          <View className="flex-row w-full justify-between px-1 items-center">
            <View className="flex-row px-2 gap-8 justify-center items-center">
              <TouchableOpacity>
                <FontAwesome name="heart" size={24} color={"red"} />
                {/* <Feather name="heart" size={24} color="gray" /> */}
              </TouchableOpacity>
              <TouchableOpacity>
                <FontAwesome5 name="comment" size={24} color="gray" />
              </TouchableOpacity>
            </View>
            <View className="">
              <TouchableOpacity>
                <Feather name="bookmark" size={24} color={"gray"} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View className="comment-container w-full h-full gap-2   flex-col px-5  ">
          <Text className="text-white">{data.like} like</Text>
          <Text className="text-white opacity-55 text-[12px]">
            about {data.time} ago
          </Text>
        </View>
      </View>
    );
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
    <>
      <FlatList
        data={data}
        renderItem={({ item }) => <Postrander data={item} />}
        keyExtractor={(item) => JSON.stringify(item.id)}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#32cd32"]}
            tintColor={"#32cd32"}
            progressBackgroundColor={"lightgray"}
          />
        }
        ListHeaderComponent={() => (
          <View>
            <View className="flex-row justify-between items-center px-3">
              <Text className="text-3xl  font-sans py-4  px-4 text-green-600">
                Spotlight
              </Text>
              <TouchableOpacity className="text-2xl font-sans py-4 px-4 text-green-600">
                <MaterialIcons name="logout" size={24} color="green" />
              </TouchableOpacity>
            </View>
            <ScrollView
              style={{ height: 100 }}
              showsHorizontalScrollIndicator={false}
              horizontal={true}
            >
              {data.map((item) => (
                <Storyrander key={item.id} data={item} />
              ))}
            </ScrollView>
          </View>
        )}
      />

      <Modal visible={modalVisible} transparent={true}>
        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            justifyContent: "center",
            alignItems: "center",
          }}
          onPress={closeImage}
          activeOpacity={1}
        >
          <Image
            source={{ uri: selectedImage }}
            style={{ width: "100%", height: "100%", resizeMode: "contain" }}
          />
        </TouchableOpacity>
      </Modal>
    </>
  );
};

export default Home;
