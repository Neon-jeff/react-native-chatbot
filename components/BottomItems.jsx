import { View, Text, Image } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import LottieView from "lottie-react-native";
import { Pressable } from "react-native";
import Voice from "@react-native-voice/voice";

// import { key } from "./../api/api";

const BottomItems = ({ setPrompt }) => {
  let animation = useRef(null);
  let [pressed, setPressed] = useState(false);
  let [results, setResults] = useState([]);
  useEffect(() => {
    Voice.onSpeechError = onSpeechError;
    Voice.onSpeechResults = onSpeechResults;
    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  const startSpeechToText = async () => {
    await Voice.start("en-US", {
      RECOGNIZER_ENGINE: "services",
      EXTRA_PARTIAL_RESULTS: true,
    });
    setPressed(true);
    animation.current?.play();
  };

  const stopSpeechToText = async () => {
    await Voice.stop();
    setPressed(false);
    animation.current?.reset();
    animation.current?.pause();
  };

  const onSpeechResults = (result) => {
    console.log("result here");
    console.log(result.value);
    setResults(result.value);
    let word = "";
    result.value.forEach((item) => {
      word += item;
    });
    console.log(word);
    setPrompt(result.value[0]);
  };

  const onSpeechError = (error) => {
    console.log("bbb");
    console.log(error);
  };
  return (
    <View>
      {!pressed ? (
        <Pressable
          className="  rounded-md items-center p-5"
          onPress={startSpeechToText}
        >
          <Image
            source={require("../assets/images/app/mic.png")}
            className="w-8 h-8  "
          />
        </Pressable>
      ) : (
        <Pressable
          className=" p-5 rounded-md items-center"
          onPress={stopSpeechToText}
        >
          <LottieView
            source={require("../assets/animations/mic.json")}
            ref={animation}
            className="w-20 h-20 "
          />
        </Pressable>
      )}
      <Text
        className={`text-center text-lg  font-pmedium ${
          pressed ? "text-green-500" : ""
        }`}
      >
        {pressed ? "Listening" : "Tap to speak"}
      </Text>
      {/* {results.map((r, i) => (
        <Text key={i}>{r}</Text>
      ))} */}
    </View>
  );
};

export default BottomItems;
