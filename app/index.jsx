import { View, Text, StyleSheet, Image } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import robot from "../assets/images/app/robot.png";
import DialogueBox from "../components/DialogueBox";
import BottomItems from "../components/BottomItems";

const Home = () => {
  let [prompt, setPrompt] = useState("");
  return (
    <SafeAreaView
      className="flex-1 p-5 items-center bg-white "
      style={{ gap: 10 }}
    >
      <Image source={robot} className="w-16 h-16 mb-10" resizeMode="contain" />
      <Text className="font-pmedium self-start text-xl ">
        Assistant (Marvis)
      </Text>
      <DialogueBox prompt={prompt} />
      <BottomItems setPrompt={setPrompt} />
    </SafeAreaView>
  );
};

export default Home;
