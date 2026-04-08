import React, { useState } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import QuickStart from "../component/QuickStart";
import PresetList from "../component/PresetList";
import InterstitialAd from "../Promotional_Ad/InterstitialAd";
import BannerAd from "../Promotional_Ad/BannerAd";

const AlarmScreen = () => {
  const [adVisible, setAdVisible] = useState(true);

  return (
    <View style={styles.container}>
      <InterstitialAd
        visible={adVisible}
        onClose={() => setAdVisible(false)}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <QuickStart />
        <PresetList />
      </ScrollView>

      {/* Banner stays fixed at the bottom, outside ScrollView */}
      <BannerAd />
    </View>
  );
};

export default AlarmScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a2e",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
  },
});