import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, Text, View } from "react-native";

const like = () => {
  const [loading, setLoading] = useState(true);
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
  const Notfication = () => {
    return (
      <View className="w-full h-[80px] flex-row  mt-2">
        <View className="h-full w-[20%] relative">
          <Image
            className="w-full h-full rounded-full"
            source={require("../../assets/images/arbab.png")}
          />
          <View className="absolute bottom-0 right-0 flex justify-center items-center w-[25px] h-[25px]  rounded">
            <FontAwesome
              name="user"
              className="z-10"
              size={24}
              color={"green"}
            />
          </View>
        </View>
        <View className="h-full px-4 w-[60%]  flex-col ">
          <Text className="text-[23px] text-white uppercase overflow-x-hidden">
            programmer.dev
          </Text>
          <Text className="text-xl opacity-70 text-white">
            start following you
          </Text>
          <Text className="text-xs opacity-50 text-white">
            about 2 hour ago
          </Text>
        </View>
        <View className="h-full w-[20%] ">
          <Text className="w-full h-full">
            <Image
              className="w-full h-full rounded-md"
              source={require("../../assets/images/a.jpg")}
            />
          </Text>
        </View>
      </View>
    );
  };
  return (
    <View>
      <View className=" flex w-full px-4 h-[50px] flex-row justify-between items-center">
        <Text className="flex-shrink w-[10%]">
          <Feather
            onPress={() => router.back()}
            name="arrow-left"
            size={24}
            color="gray"
          />
        </Text>
        <Text className="w-[90%] text-center text-3xl text-green-700">Notfication</Text>
      </View>
      <Notfication />
      <Notfication />
      <Notfication />
    </View>
  );
};

export default like;
