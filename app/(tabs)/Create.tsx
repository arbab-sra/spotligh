import Feather from "@expo/vector-icons/Feather";
import * as DocumentPicker from "expo-document-picker";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
const create = () => {
  const [uri, seturi] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(true);
  async function pickDocument() {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: "*/*" }); // '*' allows any file type
      if (result.assets[0].uri) {
        seturi(result.assets[0].uri);
      }
    } catch (error) {
      console.log(error);
    }
  }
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
    <View className="flex w-full h-full  flex-col justify-between items-center border-2 border-black ">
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
          <Text className="w-[90%] text-center text-3xl text-white">
            Create
          </Text>
        </View>
      </View>
      <View className="h-[90%] w-full flex justify-between items-center flex-col  ">
        <TouchableOpacity
          onPress={() => {
            pickDocument();
          }}
          className={`w-full ${
            uri ? "h-[50%]" : "h-full"
          } border-2 border-white`}
        >
          <Image
            style={{ width: "100%", height: "100%", resizeMode: "contain" }}
            source={uri ? { uri } : require("../../assets/images/arbab.png")}
          />
        </TouchableOpacity>
        {uri && (
          <View className="w-full h-[50%] flex-col justify-center gap-6 items-center px-4">
            <TextInput
              placeholder="Enter a caption"
              placeholderTextColor="gray"
              onChangeText={setInputValue}
              value={inputValue}
              multiline
              blurOnSubmit={false} // Prevent keyboard from closing on Enter
              className="text-white  text-xl border-2 border-white w-full p-2"
              style={{ maxHeight: 150, textAlignVertical: "top" }} // Allows vertical growing + scroll
              scrollEnabled
            />
            <TouchableOpacity onPress={() => router.back()} className="flex justify-center items-center px-6 p-2  rounded  bg-green-700">
              <Text className="text-white text-2xl">Post</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default create;
