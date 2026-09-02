import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Card, Text, IconButton, Chip } from "react-native-paper";
import * as Haptics from "expo-haptics";

export default function ItemSolicitud({ item, onPress }) {
  const [isPriority, setIsPriority] = useState(item.prioritario || false);

  const togglePriority = async () => {
    const nextState = !isPriority;
    setIsPriority(nextState);

    if (nextState) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    } else {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handlePressCard = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress(item);
  };

  const getStatusConfig = (estado) => {
    switch (estado.toLowerCase()) {
      case "aprobado":
        return { color: "#2E7D32", bg: "#E8F5E9", border: "#2E7D32" };
      case "rechazado":
        return { color: "#C62828", bg: "#FFEBEE", border: "#C62828" };
      default:
        return { color: "#F57C00", bg: "#FFF3E0", border: "#F57C00" };
    }
  };

  const statusStyle = getStatusConfig(item.estado);

  return (
    <Card
      style={[styles.card, { borderLeftColor: statusStyle.border }]}
      onPress={handlePressCard}
      mode="elevated"
    >
      <Card.Content style={styles.cardContent}>
        <View style={styles.headerRow}>
          <View style={styles.infoContainer}>
            <Text style={styles.itemTitle}>{item.titulo}</Text>
            <Text style={styles.itemSubtitle}>
              Cantidad:{" "}
              <Text style={styles.boldText}>{item.cantidad} unidades</Text>
            </Text>
          </View>
          <IconButton
            icon={isPriority ? "star" : "star-outline"}
            iconColor={isPriority ? "#FFB300" : "#8A7A9E"}
            size={24}
            onPress={togglePriority}
            style={styles.starButton}
          />
        </View>

        <View style={styles.footerRow}>
          <Chip
            style={[styles.statusChip, { backgroundColor: statusStyle.bg }]}
            textStyle={[styles.statusText, { color: statusStyle.color }]}
            compact
          >
            {item.estado}
          </Chip>
          <Text style={styles.tapHint}>Toca para evaluar →</Text>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderLeftWidth: 5,
    elevation: 3,
    shadowColor: "#130029",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  cardContent: {
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  infoContainer: {
    flex: 1,
    paddingRight: 8,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#130029",
    marginBottom: 4,
  },
  itemSubtitle: {
    fontSize: 13,
    color: "#6E627E",
  },
  boldText: {
    fontWeight: "700",
    color: "#250146",
  },
  starButton: {
    margin: 0,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#F0EAF5",
  },
  statusChip: {
    borderRadius: 8,
    height: 28,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  tapHint: {
    fontSize: 11,
    color: "#8A7A9E",
    fontWeight: "600",
  },
});
