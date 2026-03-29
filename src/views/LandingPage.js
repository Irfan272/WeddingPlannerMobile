import React, { useRef, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { COLORS, FONT } from "../config/theme";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width } = Dimensions.get("window");

const slides = [
  {
    id: "1",
    title: "Our Wedding",
    desc: "A Digital Way to Celebrate Love",
    image: require("../assets/img/Marriage-bro.png"),
  },
  {
    id: "2",
    title: "Beautiful Digital Invitations",
    desc: "Share your special moment with family and friends",
    image: require("../assets/img/Marriage-amico.png"),
  },
  {
    id: "3",
    title: "Manage Your Special Day",
    desc: "Guests, schedule, and invitations in one place",
    image: require("../assets/img/Wedding-planner-cuate.png"),
  },
];

const LandingPage = ({ navigation }) => {
  const flatRef = useRef();
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = async () => {
    if (currentIndex < slides.length - 1) {
      const nextIndex = currentIndex + 1;
      flatRef.current.scrollToIndex({ index: nextIndex, animated: true });
      setCurrentIndex(nextIndex);
    } else {
      // Tandai onboarding sudah selesai, tidak perlu muncul lagi
      await AsyncStorage.setItem("onboardingDone", "true");
      navigation.replace("LoginScreen");
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatRef}
        data={slides}
        horizontal
        pagingEnabled
        keyExtractor={(item) => item.id}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.desc}</Text>
          </View>
        )}
      />

      {/* Indicator */}
      <View style={styles.indicatorContainer}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor:
                  index === currentIndex
                    ? COLORS.indicatorActive
                    : COLORS.indicatorInactive,
                // Dot aktif sedikit lebih lebar
                width: index === currentIndex ? 20 : 10,
              },
            ]}
          />
        ))}
      </View>

      {/* Button */}
      <TouchableOpacity style={styles.button} onPress={nextSlide}>
        <Text style={styles.buttonText}>
          {currentIndex === slides.length - 1 ? "Get Started" : "Next"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default LandingPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  slide: {
    width,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  image: {
    width: 260,
    height: 260,
    resizeMode: "contain",
  },
  title: {
    fontSize: 22,
    fontFamily: FONT.bold,
    color: COLORS.text,
    marginTop: 20,
    textAlign: "center",
  },
  desc: {
    fontSize: 14,
    fontFamily: FONT.regular,
    color: COLORS.text,
    textAlign: "center",
    marginTop: 10,
  },
  indicatorContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },
  dot: {
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  button: {
    backgroundColor: COLORS.indicatorActive,
    marginHorizontal: 30,
    padding: 15,
    borderRadius: 10,
    marginBottom: 40,
  },
  buttonText: {
    textAlign: "center",
    color: COLORS.white,
    fontFamily: FONT.semiBold,
    fontSize: 16,
  },
});