import React, { useRef, useState } from "react";

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView, // ✅ added
} from "react-native";

import { router } from "expo-router";
import { styles } from "../styles/onboardingStyles";

const { width } = Dimensions.get("window");

const onboardingData = [
  {
    id: "1",
    title: "Report issues in your area",
    subtitle:
      "Help your community by reporting problems and tracking progress.",
    image: require("../assets/images/onboarding.png"),
  },
  {
    id: "2",
    title: "Track issue progress in real time",
    subtitle:
      "Stay updated as reports move from pending to resolved.",
    image: require("../assets/images/onboarding2.png"),
  },
  {
    id: "3",
    title: "Help improve your community",
    subtitle:
      "Your voice helps create safer and better neighborhoods.",
    image: require("../assets/images/onboarding3.png"),
  },
];

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);

 const flatListRef = useRef<FlatList<any>>(null);

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
      });
    } else {
      router.replace("/login");
    }
  };

  const handleSkip = () => {
    router.replace("/login");
  };

  const onScroll = (
  event: NativeSyntheticEvent<NativeScrollEvent>
) => {
    const slideIndex = Math.round(
      event.nativeEvent.contentOffset.x / width
    );
    setCurrentIndex(slideIndex);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logoText}>CityWatch</Text>

        <TouchableOpacity onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={onboardingData}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onScroll={onScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            {/* ✅ Vertical Scroll Added Here */}
            <ScrollView
              contentContainerStyle={{
                flexGrow: 1,
                alignItems: "center",
                justifyContent: "center",
                paddingBottom: 20,
              }}
              showsVerticalScrollIndicator={false}
            >
              <Image source={item.image} style={styles.image} />

              <Text style={styles.title}>{item.title}</Text>

              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </ScrollView>
          </View>
        )}
      />

      {/* Dots */}
      <View style={styles.dotsContainer}>
        {onboardingData.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              currentIndex === index && styles.activeDot,
            ]}
          />
        ))}
      </View>

      {/* Button */}
      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>
          {currentIndex === onboardingData.length - 1
            ? "Get Started"
            : "Next"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}