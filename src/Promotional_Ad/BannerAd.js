import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const BannerAd = () => {
  return (
    <View style={styles.banner}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>🎵</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.adLabel}>Ad · Calm App</Text>
        <Text style={styles.adTitle} numberOfLines={1}>
          Better sleep starts tonight
        </Text>
      </View>
      <TouchableOpacity style={styles.installBtn}>
        <Text style={styles.installText}>Install</Text>
      </TouchableOpacity>
    </View>
  );
};

export default BannerAd;

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#fef3e2",
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    fontSize: 22,
  },
  textContainer: {
    flex: 1,
  },
  adLabel: {
    fontSize: 10,
    color: "#999",
  },
  adTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  installBtn: {
    backgroundColor: "#185FA5",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  installText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});