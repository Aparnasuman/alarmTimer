import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { addPreset } from "../store/presetSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import PresetModal from "./PresetModal";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

const QuickStart = () => {
  const [sets, setSets] = useState(3);
  const [work, setWork] = useState(90);
  const [rest, setRest] = useState(30);
  const [modalVisible, setModalVisible] = useState(false);

  const navigation = useNavigation();
  const dispatch = useDispatch();
  const presets = useSelector((state) => state.presets);

  const formatTime = (total) => {
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const savePreset = async (name) => {
    const newPreset = { id: Date.now(), name, sets, work, rest };
    const updated = [...presets, newPreset];
    dispatch(addPreset(newPreset));
    await AsyncStorage.setItem("presets", JSON.stringify(updated));
    setModalVisible(false);
  };

  const handlePlayCurrent = () => {
    if (sets <= 0 || work <= 0) return alert("Enter valid sets/work/rest");
    navigation.navigate("TimerScreen", { sets, work, rest });
  };

  // ─── COUNTER ───────────────────────────────────────────────
  const Counter = ({ label, value, setValue }) => (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => setValue(Math.max(value - 1, 0))}
        >
          <Ionicons name="remove" size={22} color="#fff" />
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          value={String(value)}
          keyboardType="numeric"
          selectTextOnFocus
          onChangeText={(t) => {
            const cleaned = t.replace(/[^0-9]/g, "");
            setValue(cleaned === "" ? 0 : parseInt(cleaned, 10));
          }}
        />

        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => setValue(value + 1)}
        >
          <Ionicons name="add" size={22} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );

  // ─── TIME INPUT ────────────────────────────────────────────
  const TimeInput = ({ label, value, setter }) => {
    const toMin = (v) => String(Math.floor(v / 60)).padStart(2, "0");
    const toSec = (v) => String(v % 60).padStart(2, "0");

    const [minText, setMinText] = useState(toMin(value));
    const [secText, setSecText] = useState(toSec(value));

    // Sync text when +/- buttons change the parent value
    useEffect(() => {
      setMinText(toMin(value));
      setSecText(toSec(value));
    }, [value]);

    const commitFromText = (m, s) => {
      let minutes = parseInt(m) || 0;
      let seconds = parseInt(s) || 0;
      if (seconds > 59) seconds = 59;
      setter(minutes * 60 + seconds);
    };

    const handleMinChange = (m) => {
      const cleaned = m.replace(/[^0-9]/g, "").slice(0, 2);
      setMinText(cleaned);
      commitFromText(cleaned, secText);
    };

    const handleSecChange = (s) => {
      const cleaned = s.replace(/[^0-9]/g, "").slice(0, 2);
      setSecText(cleaned);
      commitFromText(minText, cleaned);
    };

    const handleMinBlur = () => {
      const padded = String(parseInt(minText) || 0).padStart(2, "0");
      setMinText(padded);
    };

    const handleSecBlur = () => {
      let s = parseInt(secText) || 0;
      if (s > 59) s = 59;
      setSecText(String(s).padStart(2, "0"));
      commitFromText(minText, String(s));
    };

    return (
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.controls}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => setter(Math.max(value - 1, 0))}
          >
            <Ionicons name="remove" size={22} color="#fff" />
          </TouchableOpacity>

          {/* Minutes */}
          <TextInput
            style={styles.timeInput}
            value={minText}
            keyboardType="numeric"
            maxLength={2}
            selectTextOnFocus
            onChangeText={handleMinChange}
            onBlur={handleMinBlur}
            placeholder="00"
            placeholderTextColor="#aaa"
          />

          <Text style={styles.colon}>:</Text>

          {/* Seconds */}
          <TextInput
            style={styles.timeInput}
            value={secText}
            keyboardType="numeric"
            maxLength={2}
            selectTextOnFocus
            onChangeText={handleSecChange}
            onBlur={handleSecBlur}
            placeholder="00"
            placeholderTextColor="#aaa"
          />

          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => setter(value + 1)}
          >
            <Ionicons name="add" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>⚡ QuickStart</Text>

      <Counter label="SETS" value={sets} setValue={setSets} />
      <TimeInput label="WORK" value={work} setter={setWork} />
      <TimeInput label="REST" value={rest} setter={setRest} />

      <Text style={styles.preview}>
        Work: {formatTime(work)} | Rest: {formatTime(rest)}
      </Text>

      {/* SAVE */}
      <TouchableOpacity
        style={styles.saveBtn}
        onPress={() => setModalVisible(true)}
      >
        <View style={styles.rowCenter}>
          <Ionicons name="save-outline" size={20} color="#fff" />
          <Text style={styles.saveText}> Save Preset</Text>
        </View>
      </TouchableOpacity>

      {/* PLAY */}
      <TouchableOpacity style={styles.playBtn} onPress={handlePlayCurrent}>
        <View style={styles.rowCenter}>
          <Ionicons name="play" size={20} color="#1a1a2e" />
          <Text style={styles.playText}> Play</Text>
        </View>
      </TouchableOpacity>

      <PresetModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={savePreset}
      />
    </View>
  );
};

export default QuickStart;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
    backgroundColor: "#1a1a2e",
  },
  header: {
    fontSize: 28,
    textAlign: "center",
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 20,
  },
  row: {
    alignItems: "center",
    marginBottom: 20,
  },
  rowCenter: {
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    color: "#fff",
    marginBottom: 8,
    fontWeight: "bold",
    fontSize: 13,
    letterSpacing: 1,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  iconBtn: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 8,
    padding: 6,
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.2)",
    color: "#fff",
    textAlign: "center",
    minWidth: 80,
    borderRadius: 8,
    padding: 8,
    fontSize: 16,
  },
  timeInput: {
    backgroundColor: "rgba(255,255,255,0.2)",
    color: "#fff",
    width: 52,
    textAlign: "center",
    borderRadius: 8,
    padding: 8,
    fontSize: 18,
    fontWeight: "600",
  },
  colon: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginHorizontal: 2,
  },
  preview: {
    color: "#aaa",
    textAlign: "center",
    marginTop: 10,
    fontSize: 14,
  },
  saveBtn: {
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 14,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#fff",
  },
  saveText: {
    color: "#fff",
    fontWeight: "bold",
  },
  playBtn: {
    backgroundColor: "#fff",
    padding: 14,
    marginTop: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  playText: {
    color: "#1a1a2e",
    fontWeight: "bold",
    fontSize: 16,
  },
});