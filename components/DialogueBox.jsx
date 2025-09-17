import { View, Text } from "react-native";
import React, { useState } from "react";
import BottomItems from "./BottomItems";
import { ScrollView } from "react-native";

const DialogueBox = ({ prompt }) => {
 
  const [promptHistory, setPromptHistory] = useState([]);
  return (
    <ScrollView
      className=" bg-green-50  w-full rounded-3xl p-5"
      style={{ gap: 10 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ gap: 5 }}>
        <Text className="self-end text-gray-400 text-base font-pmedium">
          Me
        </Text>
        <Text className="bg-white p-3 text-base text-green-500 font-pmedium rounded-xl w-2/3 self-end">
          {prompt}
        </Text>
      </View>
      <View style={{ gap: 5 }}>
        <Text className="text-gray-400 text-base font-pmedium">Marvis</Text>
        <Text className="bg-green-500 text-white p-3 text-base font-pmedium rounded-xl w-4/5 self-stary"></Text>
      </View>
    </ScrollView>
  );
};

export default DialogueBox;
