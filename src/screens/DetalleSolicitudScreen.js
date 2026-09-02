import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import {
  Text,
  Surface,
  Button,
  Portal,
  Dialog,
  Divider,
} from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

export default function DetalleSolicitudScreen({ route, navigation }) {
  const { solicitud } = route.params || {};
  const [dialogVisible, setDialogVisible] = useState(false);

  const handleAprobar = async () => {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    alert("Solicitud aprobada e integrada a la base de datos.");
    navigation.goBack();
  };

  const handleMostrarRechazo = async () => {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    setDialogVisible(true);
  };

  const handleConfirmarRechazo = async () => {
    setDialogVisible(false);
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    alert("Solicitud rechazada.");
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Surface style={styles.card} elevation={3}>
        <View style={styles.headerGroup}>
          <MaterialCommunityIcons
            name="package-variant-closed"
            size={36}
            color="#6818A5"
          />
          <View style={styles.headerText}>
            <Text style={styles.title}>
              {solicitud?.titulo || "Detalle de Solicitud"}
            </Text>
            <Text style={styles.badgeState}>
              Estado: {solicitud?.estado || "Pendiente"}
            </Text>
          </View>
        </View>

        <Divider style={styles.divider} />

        <View style={styles.rowDetail}>
          <Text style={styles.label}>Cantidad requerida:</Text>
          <Text style={styles.value}>{solicitud?.cantidad || 0} unidades</Text>
        </View>

        <View style={styles.rowDetail}>
          <Text style={styles.label}>Prioridad asignada:</Text>
          <Text style={styles.value}>
            {solicitud?.prioritario ? "⭐ Alta / Prioritaria" : "Normal"}
          </Text>
        </View>

        <View style={styles.rowDetail}>
          <Text style={styles.label}>Módulo origen:</Text>
          <Text style={styles.value}>Control de Stock & Inventario</Text>
        </View>

        <Divider style={styles.divider} />

        <View style={styles.actionsContainer}>
          <Button
            mode="contained"
            buttonColor="#2E7D32"
            icon="check-circle-outline"
            contentStyle={styles.buttonContent}
            style={styles.button}
            onPress={handleAprobar}
          >
            Aprobar Solicitud
          </Button>

          <Button
            mode="contained"
            buttonColor="#C62828"
            icon="close-circle-outline"
            contentStyle={styles.buttonContent}
            style={styles.button}
            onPress={handleMostrarRechazo}
          >
            Rechazar Solicitud
          </Button>
        </View>
      </Surface>

      <Portal>
        <Dialog
          visible={dialogVisible}
          onDismiss={() => setDialogVisible(false)}
          style={styles.dialog}
        >
          <Dialog.Icon icon="alert-circle-outline" color="#C62828" size={36} />
          <Dialog.Title style={styles.dialogTitle}>
            Confirmar Rechazo
          </Dialog.Title>
          <Dialog.Content>
            <Text style={styles.dialogText}>
              ¿Estás seguro de rechazar la solicitud{" "}
              <Text style={styles.boldText}>{solicitud?.titulo}</Text>? Esta
              acción registrará el error y no se podrá deshacer.
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setDialogVisible(false)} textColor="#6E627E">
              Cancelar
            </Button>
            <Button
              mode="contained"
              buttonColor="#C62828"
              onPress={handleConfirmarRechazo}
            >
              Confirmar Rechazo
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#FAF7FC",
    justifyContent: "center",
  },
  card: {
    padding: 24,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
  },
  headerGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
    color: "#130029",
  },
  badgeState: {
    fontSize: 12,
    color: "#6818A5",
    fontWeight: "700",
    marginTop: 2,
  },
  divider: {
    marginVertical: 18,
    backgroundColor: "#F0EAF5",
  },
  rowDetail: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: "#6E627E",
  },
  value: {
    fontSize: 14,
    fontWeight: "700",
    color: "#130029",
  },
  actionsContainer: {
    gap: 12,
  },
  button: {
    borderRadius: 10,
  },
  buttonContent: {
    height: 48,
  },
  dialog: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
  },
  dialogTitle: {
    textAlign: "center",
    fontWeight: "800",
    color: "#130029",
  },
  dialogText: {
    fontSize: 14,
    color: "#6E627E",
    textAlign: "center",
  },
  boldText: {
    fontWeight: "700",
    color: "#130029",
  },
});
