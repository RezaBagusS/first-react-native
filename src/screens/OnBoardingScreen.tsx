// src/screens/OnboardingScreen.tsx

import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, Image, Dimensions, TouchableOpacity, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import slides, { OnboardingSlide } from '../constants/onboarding'; // Impor tipe OnboardingSlide

const { width, height } = Dimensions.get('window');

const OnboardingScreen = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0); // Tentukan tipe number untuk state
  const flatListRef = useRef<FlatList<OnboardingSlide>>(null); // Tentukan tipe FlatList dan itemnya

  // Fungsi untuk render setiap slide
  // `item` sekarang bertipe OnboardingSlide
  const renderItem = ({ item }: { item: OnboardingSlide }) => {
    return (
      <View style={styles.slide}>
        {/* <Image source={item.image} style={styles.image} resizeMode="contain" /> */}
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    );
  };

  // Fungsi untuk update index saat slide berubah
  // Event ini bisa memiliki tipe yang lebih spesifik jika diperlukan
  const onViewableItemsChanged = useRef((info: { viewableItems: Array<{ item: OnboardingSlide; index: number | null; isViewable: boolean }>; changed: Array<any> }) => {
    if (info.viewableItems.length > 0) {
      setCurrentIndex(info.viewableItems[0].index ?? 0); // Gunakan nullish coalescing operator
    }
  }).current;

  // Fungsi untuk tombol Next
  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      // Navigasi ke Halaman Utama Aplikasi
      console.log('Navigate to Home Screen');
      // Nanti di sini akan ada fungsi navigasi, contoh:
      // navigation.replace('HomeScreen');
    }
  };

  // Komponen untuk indikator titik (dots)
  const Pagination = () => {
    return (
      <View style={styles.paginationContainer}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              currentIndex === index && styles.dotActive,
            ]}
          />
        ))}
      </View>
    );
  };

  const slideHandle = currentIndex === slides.length - 1;

  return (
    <View style={styles.container}>
      <FlatList<OnboardingSlide> // Tentukan tipe item untuk FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
      />

      <View style={styles.bottomContainer}>
        <Pagination />
        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>
            {slideHandle ? 'Mulai Sekarang' : 'Lanjut'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  slide: {
    width: width,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  image: {
    width: width * 0.8,
    height: height * 0.4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 10,
    textAlign: 'center',
    color: '#333',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    paddingHorizontal: 20,
  },
  bottomContainer: {
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#ccc',
    marginHorizontal: 5,
  },
  dotActive: {
    backgroundColor: '#6200ee',
    width: 20,
  },
  button: {
    backgroundColor: '#6200ee',
    padding: 15,
    borderRadius: 50,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default OnboardingScreen;