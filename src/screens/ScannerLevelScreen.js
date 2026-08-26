import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import { Text, Surface, Button } from 'react-native-paper';
import { Accelerometer } from 'expo-sensors';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function ScannerLevelScreen() {
    const [data, setData] = useState({ x: 0, y: 0, z: 0 });
    const [subscription, setSubscription] = useState(null);
    const [permission, requestPermission] = useCameraPermissions();
    const [photoUri, setPhotoUri] = useState(null); // Estado para la precaptura de la foto
    const cameraRef = useRef(null);

    // Control del acelerómetro para la nivelación
    const _subscribe = () => {
        setSubscription(
            Accelerometer.addListener(accelerometerData => {
                setData(accelerometerData);
            })
        );
        Accelerometer.setUpdateInterval(200);
    };

    const _unsubscribe = () => {
        subscription && subscription.remove();
        setSubscription(null);
    };

    useEffect(() => {
        _subscribe();
        return () => _unsubscribe();
    }, []);

    // Solicitud de permisos de cámara si no están otorgados
    if (!permission) {
        return <View style={styles.container} />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.permissionContainer}>
                <MaterialCommunityIcons name="camera-off" size={64} color="#6818A5" style={{ marginBottom: 16 }} />
                <Text style={styles.permissionText}>Necesitamos tu permiso para acceder a la cámara y escanear los productos.</Text>
                <Button mode="contained" buttonColor="#6818A5" onPress={requestPermission} style={styles.button}>
                    Conceder Permiso
                </Button>
            </View>
        );
    }

    // Lógica del acelerómetro (valores cercanos a 0 en X e Y indican nivelación correcta)
    const { x, y } = data;
    const isBalanced = Math.abs(x) < 0.15 && Math.abs(y) < 0.15;

    // Tomar la foto real con la cámara de Expo
    const handleCapture = async () => {
        if (cameraRef.current && isBalanced) {
            try {
                const photo = await cameraRef.current.takePictureAsync({ skipProcessing: true });
                setPhotoUri(photo.uri); // Guardamos la foto para mostrar la precaptura
            } catch (error) {
                console.error('Error al tomar la foto:', error);
            }
        }
    };

    // Confirmar la foto tomada y proceder
    const handleConfirmPhoto = () => {
        alert('¡Producto y código registrados con éxito!');
        setPhotoUri(null); // Regresa a la cámara en vivo
    };

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                {/* Vista de Cámara Real o Precaptura de la Foto */}
                <Surface style={styles.cameraPreviewSurface} elevation={2}>
                    {photoUri ? (
                        // Vista previa de la foto ya tomada (Precaptura)
                        <View style={styles.previewContainer}>
                            <Image source={{ uri: photoUri }} style={styles.capturedImage} />
                            <View style={styles.previewBadge}>
                                <MaterialCommunityIcons name="check-decagram" size={20} color="#2E7D32" />
                                <Text style={styles.previewBadgeText}>Precaptura Lista</Text>
                            </View>
                        </View>
                    ) : (
                        // Cámara en vivo con el nivelador superpuesto
                        <CameraView style={styles.camera} ref={cameraRef}>
                            <View style={styles.overlayContainer}>
                                <View style={[styles.targetFrame, { borderColor: isBalanced ? '#4CAF50' : '#FF5252' }]}>
                                    <MaterialCommunityIcons
                                        name={isBalanced ? "barcode-scan" : "cellphone-screenshot"}
                                        size={44}
                                        color={isBalanced ? "#4CAF50" : "#FF5252"}
                                    />
                                    <Text style={[styles.overlayText, { color: isBalanced ? '#4CAF50' : '#FF5252' }]}>
                                        {isBalanced ? "¡Nivelado perfecto!" : "Alinea el teléfono"}
                                    </Text>
                                </View>
                            </View>
                        </CameraView>
                    )}
                </Surface>

                {/* Tarjeta de estado del sensor (solo se muestra si estamos tomando la foto) */}
                {!photoUri && (
                    <Surface style={[styles.statusCard, { backgroundColor: isBalanced ? '#E8F5E9' : '#FFEBEE' }]} elevation={2}>
                        <MaterialCommunityIcons
                            name={isBalanced ? "check-circle" : "alert-circle"}
                            size={26}
                            color={isBalanced ? '#2E7D32' : '#C62828'}
                            style={styles.statusIcon}
                        />
                        <View style={styles.statusTextContainer}>
                            <Text style={[styles.statusTitle, { color: isBalanced ? '#2E7D32' : '#C62828' }]}>
                                {isBalanced ? '¡Dispositivo Nivelado! 🎯' : 'Dispositivo Desnivelado 📱'}
                            </Text>
                            <Text style={styles.statusSubtitle}>
                                {isBalanced
                                    ? 'La toma del producto saldrá perfecta.'
                                    : `X: ${x.toFixed(2)} | Y: ${y.toFixed(2)} - Inclina el equipo.`}
                            </Text>
                        </View>
                    </Surface>
                )}

                {/* Botones dinámicos según el estado (Capturar o Confirmar/Repetir) */}
                {photoUri ? (
                    <View style={styles.actionsRow}>
                        <Button
                            mode="outlined"
                            textColor="#6818A5"
                            style={styles.halfButton}
                            onPress={() => setPhotoUri(null)}
                        >
                            Repetir Toma
                        </Button>
                        <Button
                            mode="contained"
                            buttonColor="#6818A5"
                            style={styles.halfButton}
                            onPress={handleConfirmPhoto}
                        >
                            Guardar Producto
                        </Button>
                    </View>
                ) : (
                    <Button
                        mode="contained"
                        buttonColor="#6818A5"
                        style={styles.button}
                        disabled={!isBalanced}
                        onPress={handleCapture}
                    >
                        {isBalanced ? 'Capturar Producto' : 'Nivela para Capturar'}
                    </Button>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FAF7FC',
    },
    content: {
        flex: 1,
        padding: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cameraPreviewSurface: {
        width: '100%',
        height: 360,
        backgroundColor: '#000000',
        borderRadius: 20,
        overflow: 'hidden',
        marginBottom: 16,
        borderWidth: 2,
        borderColor: '#D0BFE5',
    },
    camera: {
        flex: 1,
        width: '100%',
    },
    overlayContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.15)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    targetFrame: {
        width: 190,
        height: 130,
        borderWidth: 2,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.08)',
    },
    overlayText: {
        fontWeight: '700',
        marginTop: 6,
        fontSize: 11,
        backgroundColor: 'rgba(0,0,0,0.65)',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
        overflow: 'hidden',
    },
    previewContainer: {
        flex: 1,
        width: '100%',
        position: 'relative',
    },
    capturedImage: {
        flex: 1,
        width: '100%',
        resizeMode: 'cover',
    },
    previewBadge: {
        position: 'absolute',
        top: 12,
        alignSelf: 'center',
        flexDirection: 'row',
        alignItem: 'center',
        backgroundColor: '#E8F5E9',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 6,
        elevation: 3,
    },
    previewBadgeText: {
        color: '#2E7D32',
        fontWeight: 'bold',
        fontSize: 12,
    },
    statusCard: {
        width: '100%',
        padding: 14,
        borderRadius: 16,
        marginBottom: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusIcon: {
        marginRight: 10,
    },
    statusTextContainer: {
        flex: 1,
    },
    statusTitle: {
        fontSize: 14,
        fontWeight: '800',
        marginBottom: 2,
    },
    statusSubtitle: {
        fontSize: 11,
        color: '#6E627E',
    },
    button: {
        width: '100%',
        borderRadius: 12,
        height: 46,
        justifyContent: 'center',
    },
    actionsRow: {
        flexDirection: 'row',
        width: '100%',
        gap: 12,
    },
    halfButton: {
        flex: 1,
        borderRadius: 12,
        height: 46,
        justifyContent: 'center',
    },
    permissionContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#FAF7FC',
    },
    permissionText: {
        textAlign: 'center',
        color: '#4A3B5C',
        fontSize: 15,
        marginBottom: 24,
    },
});