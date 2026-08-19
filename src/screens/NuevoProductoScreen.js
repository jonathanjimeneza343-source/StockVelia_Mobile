import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
    Appbar, 
    TextInput, 
    Button, 
    Card, 
    Text, 
    Avatar, 
    IconButton,
    Surface
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

export default function NuevoProductoScreen({ navigation }) {
    const [nombre, setNombre] = useState('');
    const [sku, setSku] = useState('');
    const [precio, setPrecio] = useState('');
    const [descripcion, setDescripcion] = useState('');
    
    const [imagenUri, setImagenUri] = useState(null);

    const tomarFotografia = async () => {
        const permiso = await ImagePicker.requestCameraPermissionsAsync();
        
        if (!permiso.granted) {
            Alert.alert(
                'Permiso Denegado', 
                'Se requieren permisos para usar la cámara y tomar evidencia del producto.'
            );
            return;
        }

        const resultado = await ImagePicker.launchCameraAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.8,
        });

        if (!resultado.canceled && resultado.assets && resultado.assets.length > 0) {
            setImagenUri(resultado.assets[0].uri);
        }
    };

    const seleccionarDeGaleria = async () => {
        const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();
        
        if (!permiso.granted) {
            Alert.alert(
                'Permiso Denegado', 
                'Se requieren permisos para acceder a las fotos de la galería.'
            );
            return;
        }

        const resultado = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.8,
        });

        if (!resultado.canceled && resultado.assets && resultado.assets.length > 0) {
            setImagenUri(resultado.assets[0].uri);
        }
    };

    const handleGuardarItem = () => {
        if (!nombre.trim() || !sku.trim() || !precio.trim()) {
            Alert.alert('Atención', 'Por favor completa los campos marcados con (*).');
            return;
        }

        Alert.alert(
            '¡Registro Exitoso!',
            `El producto "${nombre}" con su fotografía se ha guardado en el estado local.`,
            [
                { 
                    text: 'Aceptar', 
                    onPress: () => {
                        setNombre('');
                        setSku('');
                        setPrecio('');
                        setDescripcion('');
                        setImagenUri(null);
                        if (navigation?.canGoBack()) navigation.goBack();
                    } 
                }
            ]
        );
    };

    return (
        <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
            <Appbar.Header style={styles.appbar}>
                {navigation?.canGoBack() && (
                    <Appbar.BackAction onPress={() => navigation.goBack()} color="#130029" />
                )}
                <Appbar.Content title="Creación de Ítem" titleStyle={styles.appbarTitle} />
            </Appbar.Header>

            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.headerBlock}>
                    <Text style={styles.pageTitle}>Añadir Nuevo Producto</Text>
                    <Text style={styles.pageSubtitle}>
                        Completa la información e ingresa la foto de auditoría física.
                    </Text>
                </View>

                <Card style={styles.card} mode="elevated">
                    <Card.Title 
                        title="Evidencia de Cámara" 
                        subtitle="Captura de imagen en tiempo real"
                        titleStyle={styles.cardTitle}
                        left={(props) => (
                            <Avatar.Icon 
                                {...props} 
                                icon="camera" 
                                style={{ backgroundColor: '#F0E6FA' }} 
                                color="#6818A5" 
                            />
                        )}
                    />
                    <Card.Content>
                        {imagenUri ? (
                            <View style={styles.previewBox}>
                                <Image source={{ uri: imagenUri }} style={styles.previewImage} />
                                <IconButton
                                    icon="delete-outline"
                                    containerColor="#FFEBEE"
                                    iconColor="#D32F2F"
                                    size={20}
                                    style={styles.deleteBadge}
                                    onPress={() => setImagenUri(null)}
                                />
                            </View>
                        ) : (
                            <Surface style={styles.placeholderBox} elevation={0}>
                                <MaterialCommunityIcons name="camera-plus-outline" size={42} color="#888888" />
                                <Text style={styles.placeholderText}>Sin imagen registrada</Text>
                            </Surface>
                        )}

                        <View style={styles.actionsRow}>
                            <Button
                                mode="contained"
                                buttonColor="#6818A5"
                                textColor="#FFFFFF"
                                icon="camera"
                                onPress={tomarFotografia}
                                style={styles.btnAction}
                                contentStyle={styles.btnContent}
                            >
                                Tomar Foto
                            </Button>

                            <Button
                                mode="outlined"
                                textColor="#6818A5"
                                icon="image"
                                onPress={seleccionarDeGaleria}
                                style={styles.btnAction}
                                contentStyle={styles.btnContent}
                            >
                                Galería
                            </Button>
                        </View>
                    </Card.Content>
                </Card>

                <Card style={styles.card} mode="elevated">
                    <Card.Title 
                        title="Detalles del Producto" 
                        titleStyle={styles.cardTitle}
                        left={(props) => (
                            <Avatar.Icon 
                                {...props} 
                                icon="archive-outline" 
                                style={{ backgroundColor: '#F0E6FA' }} 
                                color="#6818A5" 
                            />
                        )}
                    />
                    <Card.Content style={styles.formGap}>
                        <TextInput
                            label="Nombre del Ítem *"
                            value={nombre}
                            onChangeText={setNombre}
                            mode="outlined"
                            outlineColor="#EBD3FF"
                            activeOutlineColor="#6818A5"
                            left={<TextInput.Icon icon="square-edit-outline" color="#6818A5" />}
                        />

                        <View style={styles.twoColumns}>
                            <View style={{ flex: 1 }}>
                                <TextInput
                                    label="SKU *"
                                    value={sku}
                                    onChangeText={setSku}
                                    mode="outlined"
                                    outlineColor="#EBD3FF"
                                    activeOutlineColor="#6818A5"
                                    left={<TextInput.Icon icon="barcode" color="#6818A5" />}
                                />
                            </View>
                            <View style={{ flex: 1 }}>
                                <TextInput
                                    label="Precio *"
                                    value={precio}
                                    onChangeText={setPrecio}
                                    keyboardType="numeric"
                                    mode="outlined"
                                    outlineColor="#EBD3FF"
                                    activeOutlineColor="#6818A5"
                                    left={<TextInput.Icon icon="currency-usd" color="#6818A5" />}
                                />
                            </View>
                        </View>

                        <TextInput
                            label="Notas adicionales"
                            value={descripcion}
                            onChangeText={setDescripcion}
                            mode="outlined"
                            multiline
                            numberOfLines={3}
                            outlineColor="#EBD3FF"
                            activeOutlineColor="#6818A5"
                            left={<TextInput.Icon icon="note-text-outline" color="#6818A5" />}
                        />

                        <Button
                            mode="contained"
                            buttonColor="#6818A5"
                            textColor="#FFFFFF"
                            icon="content-save"
                            onPress={handleGuardarItem}
                            style={styles.btnSave}
                            contentStyle={{ height: 48 }}
                        >
                            Guardar Ítem
                        </Button>
                    </Card.Content>
                </Card>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FAF7FC',
    },
    appbar: {
        backgroundColor: '#FAF7FC',
        elevation: 0,
    },
    appbarTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#130029',
    },
    container: {
        paddingHorizontal: 16,
        paddingBottom: 40,
    },
    headerBlock: {
        marginBottom: 16,
    },
    pageTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#130029',
    },
    pageSubtitle: {
        fontSize: 13,
        color: '#6E627E',
        marginTop: 2,
    },
    card: {
        marginBottom: 16,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: '#130029',
    },
    placeholderBox: {
        height: 150,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#EBD3FF',
        borderStyle: 'dashed',
        backgroundColor: '#FAF7FC',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 14,
    },
    placeholderText: {
        fontSize: 12,
        color: '#888888',
        marginTop: 6,
        fontWeight: '600',
    },
    previewBox: {
        position: 'relative',
        marginBottom: 14,
    },
    previewImage: {
        width: '100%',
        height: 180,
        borderRadius: 12,
    },
    deleteBadge: {
        position: 'absolute',
        top: 6,
        right: 6,
    },
    actionsRow: {
        flexDirection: 'row',
        gap: 10,
    },
    btnAction: {
        flex: 1,
        borderRadius: 10,
        borderColor: '#6818A5',
    },
    btnContent: {
        height: 42,
    },
    formGap: {
        gap: 12,
    },
    twoColumns: {
        flexDirection: 'row',
        gap: 10,
    },
    btnSave: {
        marginTop: 6,
        borderRadius: 10,
    },
});