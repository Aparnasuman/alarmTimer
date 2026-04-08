import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { deletePreset } from "../store/presetSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

const PresetCard = ({ item }) => {
  const dispatch = useDispatch();
  const presets = useSelector((state) => state.presets);
  const navigation = useNavigation();


  const formatTime = (sec) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };


  const handleDelete = async () => {
    const updated = presets.filter((p) => p.id !== item.id);
    dispatch(deletePreset(item.id));
    await AsyncStorage.setItem("presets", JSON.stringify(updated));
  };


  const handlePlay = () => {
    navigation.navigate("TimerScreen", {
      sets: item.sets,
      work: item.work,
      rest: item.rest,
    });
  };

  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.title}>📋 {item.name}</Text>
        <Text style={styles.detail}>Sets: {item.sets}</Text>
        <Text style={styles.detail}>Work: {formatTime(item.work)}</Text>
        <Text style={styles.detail}>Rest: {formatTime(item.rest)}</Text>
      </View>

      <View style={styles.actions}>
       <TouchableOpacity onPress={handlePlay} style={styles.playBtn}>
          <Ionicons name="play-outline" size={20} color="#2ecc71" />
        </TouchableOpacity> 

        <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn}>
          <Ionicons name="trash-outline" size={20} color="#e74c3c" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PresetCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#16213e",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  info: { flex: 1 },
  title: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#fff",
    marginBottom: 6,
  },
  detail: {
    color: "#a0a0b0",
    fontSize: 13,
    marginTop: 2,
  },
  actions: {
    flexDirection: "row",
  },
  playBtn: {
    padding: 8,
    backgroundColor: "#1a1a2e",
    borderRadius: 8,
    marginRight: 10,
  },
  deleteBtn: {
    padding: 8,
    backgroundColor: "#1a1a2e",
    borderRadius: 8,
  },
});