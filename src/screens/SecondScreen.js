import React, { useEffect, useState, useRef } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useAudioPlayer } from "expo-audio";

const SecondScreen = ({ route, navigation }) => {
  const { sets, work, rest } = route.params;

  const [currentSet, setCurrentSet] = useState(1);
  const [isWork, setIsWork] = useState(true);
  const [time, setTime] = useState(work);
  const [isRunning, setIsRunning] = useState(true);
  const [isFinished, setIsFinished] = useState(false);

  const workPlayer = useAudioPlayer(require("./sound.mp3"));
  const restPlayer = useAudioPlayer(require("./rest.mp3"));

  const loopActive = useRef(false);
  const activePhase = useRef(null);

  // ─── STOP ALL SOUNDS ─────────────────────────────────────────────
  const stopAllSounds = async () => {
    loopActive.current = false;
    activePhase.current = null;
    try { workPlayer.pause(); workPlayer.seekTo(0); } catch (e) {}
    try { restPlayer.pause(); restPlayer.seekTo(0); } catch (e) {}
  };

  // ─── SOUND LOOP (uses actual sound duration, no mixing) ──────────
  const startSoundLoop = async (player, phase) => {
    await stopAllSounds();
    await new Promise((r) => setTimeout(r, 80)); // ensure previous loop exits

    loopActive.current = true;
    activePhase.current = phase;

    while (loopActive.current && activePhase.current === phase) {
      try {
        player.seekTo(0);
        player.play();

        // Wait for the sound's actual duration before looping
        const soundDurationMs = (player.duration ?? 3) * 1000;

        await new Promise((resolve) => {
          let elapsed = 0;
          const tick = setInterval(() => {
            elapsed += 100;
            if (elapsed >= soundDurationMs || !loopActive.current || activePhase.current !== phase) {
              clearInterval(tick);
              resolve();
            }
          }, 100);
        });

      } catch (e) {
        console.log("Sound error:", e);
        break;
      }
    }
  };

  // ─── TRIGGER CORRECT SOUND ON PHASE / RUNNING CHANGE ────────────
  useEffect(() => {
    if (isFinished || !isRunning) {
      stopAllSounds();
      return;
    }

    startSoundLoop(isWork ? workPlayer : restPlayer, isWork ? "work" : "rest");

    return () => { loopActive.current = false; };
  }, [isWork, isRunning, isFinished]);

  // ─── TIMER ───────────────────────────────────────────────────────
  useEffect(() => {
    if (!isRunning || isFinished) return;

    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev > 0) return prev - 1;

        if (isWork) {
          setIsWork(false);
          return rest;
        } else {
          if (currentSet < sets) {
            setCurrentSet((s) => s + 1);
            setIsWork(true);
            return work;
          } else {
            setIsRunning(false);
            setIsFinished(true);
            return 0;
          }
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, isWork, currentSet, isFinished]);

  // ─── RESET ───────────────────────────────────────────────────────
  const handleReset = async () => {
    await stopAllSounds();
    setCurrentSet(1);
    setIsWork(true);
    setTime(work);
    setIsRunning(false);
    setIsFinished(false);
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.setText}>Set {currentSet} / {sets}</Text>

      {isFinished ? (
        <>
          <Text style={styles.finished}>🎉 Finished 🎉</Text>
          <Text style={styles.subText}>Great job! All sets completed 💪</Text>
        </>
      ) : (
        <>
          <Text style={styles.mode}>{isWork ? "WORK 🔥" : "REST 😌"}</Text>
          <Text style={styles.timer}>{formatTime(time)}</Text>

          <View style={styles.controls}>
            <TouchableOpacity style={styles.btn} onPress={() => setIsRunning((r) => !r)}>
              <Text style={styles.btnText}>{isRunning ? "Pause" : "Resume"}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btn} onPress={handleReset}>
              <Text style={styles.btnText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>⬅ Back</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SecondScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1a1a2e", justifyContent: "center", alignItems: "center" },
  setText: { color: "#fff", fontSize: 18, marginBottom: 10 },
  mode: { fontSize: 22, color: "#fff", marginBottom: 20 },
  timer: { fontSize: 60, color: "#fff", fontWeight: "bold" },
  controls: { flexDirection: "row", marginTop: 30 },
  btn: { backgroundColor: "#fff", padding: 12, marginHorizontal: 10, borderRadius: 10 },
  btnText: { fontWeight: "bold" },
  back: { marginTop: 30, color: "#aaa" },
  finished: { fontSize: 40, color: "#00ffcc", fontWeight: "bold", marginBottom: 10 },
  subText: { color: "#fff", fontSize: 16 },
});