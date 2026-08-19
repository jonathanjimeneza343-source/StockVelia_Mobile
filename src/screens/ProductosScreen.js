import React, { useEffect, useState } from 'react';
import { StyleSheet, View, ScrollView, Linking, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Text, Button, Chip, FAB, Surface } from 'react-native-paper';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';

const CATALAGOS_MODULOS = [
    {
        id: '1',
        sku: 'MOD-STK-01',
        nombre: 'Gestor de Existencias & QR',
        descripcion: 'Genera etiquetas con códigos QR para auditorías rápidas y control de entradas/salidas en tiempo real.',
        estado: 'Disponible',
        precio: '$49.000 / mes',
        imagen: 'https://myqrcode.com/wp-content/uploads/2024/06/QR-Codes-for-Inventories_Main-Illustration-4.webp',
    },
    {
        id: '2',
        sku: 'MOD-REP-02',
        nombre: 'Motor de Reposición Automática',
        descripcion: 'Calcula puntos de reorden y envía alertas a proveedores según el consumo diario de tu negocio.',
        estado: 'Pro',
        precio: '$89.000 / mes',
        imagen: 'https://www.slimstock.com/wp-content/uploads/2015/02/stock-replenishemnt-warehouse.webp',
    },
    {
        id: '3',
        sku: 'MOD-ANA-03',
        nombre: 'Módulo Analítico & Matriz ABC',
        descripcion: 'Identifica automáticamente tus productos estrella (80% de ventas) y aquellos con capital estancado.',
        estado: 'Empresarial',
        precio: '$129.000 / mes',
        imagen: 'https://img.outvio.com/fit-in/976x0/filters:quality(60):format(webp)/cleh0irtd0005724adzpigvac.jpg',
    },
];

export default function ProductosScreen({ route, navigation }) {
    const [productoDestacado, setProductoDestacado] = useState(null);

    useEffect(() => {
        if (route?.params?.productoSeleccionado) {
            setProductoDestacado(route.params.productoSeleccionado);
        }
    }, [route?.params?.productoSeleccionado]);

    const cotizarModulo = (nombreModulo) => {
        const telefono = '573001234567';
        const texto = encodeURIComponent(`Hola StockVelia, me interesa cotizar el módulo: *${nombreModulo}*.`);
        Linking.openURL(`https://wa.me/${telefono}?text=${texto}`).catch(() => {
            Alert.alert('Error', 'No se pudo iniciar la cotización en WhatsApp.');
        });
    };

    const verDemo = (nombreModulo) => {
        Linking.openURL('https://expo.dev').catch(() => {
            Alert.alert('Demo', `Visualizando la demo interactiva de ${nombreModulo}`);
        });
    };

    return (
        <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
            <View style={styles.mainContainer}>
                <ScrollView
                    contentContainerStyle={styles.container}
                    showsVerticalScrollIndicator={false}
                    bounces={true}
                >
                    <View style={styles.pageHeader}>
                        <View style={styles.headerTitleRow}>
                            <View style={styles.headerIconContainer}>
                                <MaterialCommunityIcons name="shape-plus" size={18} color="#6818A5" />
                            </View>
                            <Text style={styles.pageTitle}>Catálogo & Soluciones</Text>
                        </View>
                        <Text style={styles.pageSubtitle}>Módulos escalables integrables a tu operación</Text>
                    </View>

                    {productoDestacado && (
                        <Surface style={styles.bannerDestacado} elevation={2}>
                            <View style={styles.bannerHeader}>
                                <View style={styles.bannerBadge}>
                                    <MaterialCommunityIcons name="star-outline" size={14} color="#6818A5" />
                                    <Text style={styles.bannerBadgeText}>SELECCIONADO DESDE INICIO</Text>
                                </View>
                                <TouchableOpacity onPress={() => setProductoDestacado(null)}>
                                    <MaterialCommunityIcons name="close-circle" size={20} color="#8A7A9E" />
                                </TouchableOpacity>
                            </View>

                            <Text style={styles.bannerTitle}>{productoDestacado.nombre}</Text>
                            <Text style={styles.bannerSubtext}>
                                SKU: {productoDestacado.sku} | Estado: {productoDestacado.estado}
                            </Text>

                            <View style={styles.bannerFooter}>
                                <Text style={styles.bannerPrice}>{productoDestacado.precio}</Text>
                                <Button
                                    mode="contained"
                                    compact
                                    buttonColor="#6818A5"
                                    onPress={() => cotizarModulo(productoDestacado.nombre)}
                                >
                                    Consultar
                                </Button>
                            </View>
                        </Surface>
                    )}

                    {CATALAGOS_MODULOS.map((item) => (
                        <Card key={item.id} style={styles.card} mode="elevated">
                            <Card.Cover source={{ uri: item.imagen }} style={styles.cardImage} />
                            <Card.Content style={styles.cardContent}>
                                <View style={styles.chipRow}>
                                    <Chip style={styles.chipSku} textStyle={styles.chipSkuText} compact>
                                        {item.sku}
                                    </Chip>
                                    <Chip style={styles.chipEstado} textStyle={styles.chipEstadoText} compact>
                                        {item.estado}
                                    </Chip>
                                </View>

                                <Text style={styles.title}>{item.nombre}</Text>
                                <Text style={styles.description}>{item.descripcion}</Text>

                                <View style={styles.priceContainer}>
                                    <Feather name="tag" size={16} color="#6818A5" />
                                    <Text style={styles.priceLabel}>Plan desde: </Text>
                                    <Text style={styles.priceValue}>{item.precio}</Text>
                                </View>
                            </Card.Content>

                            <Card.Actions style={styles.actions}>
                                <Button
                                    mode="outlined"
                                    textColor="#6818A5"
                                    icon={({ color }) => <Feather name="eye" size={16} color={color} />}
                                    style={styles.btnSecundario}
                                    contentStyle={styles.btnContentCenter}
                                    labelStyle={{ fontSize: 12, fontWeight: '700' }}
                                    onPress={() => verDemo(item.nombre)}
                                >
                                    Demo
                                </Button>

                                <Button
                                    mode="contained"
                                    buttonColor="#6818A5"
                                    textColor="#FFFFFF"
                                    icon={({ color }) => <Feather name="send" size={15} color={color} />}
                                    style={styles.btnPrincipal}
                                    contentStyle={styles.btnContentCenter}
                                    labelStyle={{ fontSize: 12, fontWeight: '700' }}
                                    onPress={() => cotizarModulo(item.nombre)}
                                >
                                    Cotizar
                                </Button>
                            </Card.Actions>
                        </Card>
                    ))}
                </ScrollView>

                <FAB
                    icon="plus"
                    style={styles.fab}
                    color="#FFFFFF"
                    label="Nuevo Producto"
                    onPress={() => navigation.navigate('NuevoProducto')}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FAF7FC',
    },
    mainContainer: {
        flex: 1,
        position: 'relative',
    },
    container: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 110,
        flexGrow: 1,
    },
    pageHeader: {
        marginBottom: 16,
        paddingVertical: 4,
    },
    headerTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    headerIconContainer: {
        width: 32,
        height: 32,
        borderRadius: 10,
        backgroundColor: 'rgba(104, 24, 165, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    pageTitle: {
        fontSize: 23,
        fontWeight: '900',
        color: '#130029',
        letterSpacing: -0.5,
        lineHeight: 28,
    },
    pageSubtitle: {
        fontSize: 13,
        color: '#6E627E',
        marginTop: 4,
        fontWeight: '500',
        paddingLeft: 42,
    },
    bannerDestacado: {
        backgroundColor: '#F3E8FF',
        borderRadius: 16,
        padding: 14,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#B14AED',
    },
    bannerHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    bannerBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    bannerBadgeText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#6818A5',
    },
    bannerTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: '#130029',
    },
    bannerSubtext: {
        fontSize: 12,
        color: '#6E627E',
        marginTop: 2,
    },
    bannerFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },
    bannerPrice: {
        fontSize: 16,
        fontWeight: '900',
        color: '#6818A5',
    },
    card: {
        marginBottom: 20,
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        elevation: 2,
    },
    cardImage: {
        height: 140,
    },
    cardContent: {
        paddingTop: 16,
        justifyContent: 'center',
    },
    chipRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 10,
    },
    chipSku: {
        backgroundColor: '#F0E6FA',
    },
    chipSkuText: {
        color: '#6818A5',
        fontSize: 10,
        fontWeight: '800',
    },
    chipEstado: {
        backgroundColor: '#EBD3FF',
    },
    chipEstadoText: {
        color: '#250146',
        fontSize: 10,
        fontWeight: '800',
    },
    title: {
        fontSize: 17,
        fontWeight: '700',
        color: '#130029',
        marginBottom: 4,
    },
    description: {
        fontSize: 13,
        color: '#666666',
        lineHeight: 18,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#F0E6FA',
        gap: 6,
    },
    priceLabel: {
        fontSize: 12,
        color: '#888888',
    },
    priceValue: {
        fontSize: 15,
        fontWeight: '800',
        color: '#6818A5',
    },
    actions: {
        paddingHorizontal: 16,
        paddingBottom: 16,
        justifyContent: 'center',
        gap: 10,
    },
    btnSecundario: {
        flex: 1,
        borderColor: '#6818A5',
        borderRadius: 10,
    },
    btnPrincipal: {
        flex: 1,
        borderRadius: 10,
    },
    btnContentCenter: {
        height: 42,
        alignItems: 'center',
        justifyContent: 'center',
    },
    fab: {
        position: 'absolute',
        margin: 16,
        right: 0,
        bottom: 10,
        backgroundColor: '#6818A5',
        borderRadius: 16,
    },
});