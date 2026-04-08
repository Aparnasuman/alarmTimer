import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";

const InterstitialAd = ({ visible, onClose }) => {
  const [countdown, setCountdown] = useState(3);
  const [canClose, setCanClose] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setCountdown(3);
    setCanClose(false);

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setCanClose(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [visible]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.adCard}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.sponsoredBadge}>
              <Text style={styles.sponsoredText}>SPONSORED</Text>
            </View>
            <TouchableOpacity
              onPress={canClose ? onClose : null}
              style={[styles.closeBtn, !canClose && styles.closeBtnDisabled]}
            >
              <Text style={styles.closeText}>
                {canClose ? "✕" : `${countdown}s`}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Ad image placeholder */}
          <View style={styles.adImageContainer}>
            <Text style={styles.adEmoji}>⏰</Text>
            <Text style={styles.adBrand}>Sleep Sounds Pro</Text>
          </View>

          {/* Ad copy */}
          <Text style={styles.adTitle}>Fall asleep faster tonight</Text>
          <Text style={styles.adSubtitle}>
            500+ calming sounds. Try free for 7 days.
          </Text>

          {/* CTA */}
          <TouchableOpacity style={styles.ctaButton}>
            <Text style={styles.ctaText}>Try Free</Text>
          </TouchableOpacity>

          <Text style={styles.adDisclaimer}>
            {canClose ? "Tap ✕ to close" : `Ad closes in ${countdown}s`}
          </Text>
        </View>
      </View>
    </Modal>
  );
};

export default InterstitialAd;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  adCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    width: "85%",
    maxWidth: 340,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sponsoredBadge: {
    backgroundColor: "#f0f0f0",
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  sponsoredText: {
    fontSize: 10,
    color: "#888",
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#e8e8e8",
    justifyContent: "center",
    alignItems: "center",
  },
  closeBtnDisabled: {
    backgroundColor: "#f5f5f5",
  },
  closeText: {
    fontSize: 13,
    color: "#333",
    fontWeight: "600",
  },
  adImageContainer: {
    backgroundColor: "#e8f4fd",
    borderRadius: 12,
    height: 120,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  adEmoji: {
    fontSize: 36,
    marginBottom: 4,
  },
  adBrand: {
    fontSize: 12,
    color: "#185FA5",
    fontWeight: "600",
  },
  adTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 6,
  },
  adSubtitle: {
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
    marginBottom: 16,
  },
  ctaButton: {
    backgroundColor: "#185FA5",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  ctaText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  adDisclaimer: {
    fontSize: 11,
    color: "#aaa",
    textAlign: "center",
  },
});