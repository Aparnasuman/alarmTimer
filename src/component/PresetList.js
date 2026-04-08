import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { useSelector } from "react-redux";
import PresetCard from "./PresetCard";

const PresetList = () => {
  const presets = useSelector((state) => state.presets);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Saved Presets</Text>

      {presets.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No presets yet</Text>
          <Text style={styles.emptySubText}>
            Create one using QuickStart above
          </Text>
        </View>
      ) : (
        presets.map((item) => <PresetCard key={item.id.toString()} item={item} />)
      )}
    </View>
  );
};

export default PresetList;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#1a1a2e",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#fff",
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 40,
  },
  emptyText: {
    color: "#a0a0b0",
    fontSize: 16,
    fontWeight: "bold",
  },
  emptySubText: {
    color: "#555",
    fontSize: 13,
    marginTop: 6,
  },
});