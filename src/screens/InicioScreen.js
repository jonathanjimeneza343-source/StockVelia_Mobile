import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ScrollView, Alert, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Text, Button, Badge, Surface, TouchableRipple } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PRODUCTOS_DESTACADOS = [
    {
        id: 'p1',
        sku: 'SKU-8829',
        nombre: 'Lector Láser QR / Barcode 2D',
        stock: 24,
        precio: '$85.000',
        estado: 'Disponible',
        imagen: 'https://5.imimg.com/data5/SELLER/Default/2023/9/341815419/OH/TK/XU/3215442/2d-barcode-reader-500x500.jpg',
    },
    {
        id: 'p2',
        sku: 'SKU-1042',
        nombre: 'Impresora Térmica de Etiquetas',
        stock: 4,
        precio: '$140.000',
        estado: 'Stock Bajo',
        imagen: 'https://exitocol.vtexassets.com/arquivos/ids/25595245/impresora-termica-directa-de-etiquetas-de-envio-hp-hpke100-tamano-papel-4x6-203.jpg?v=638677125755270000',
    },
    {
        id: 'p3',
        sku: 'SKU-3091',
        nombre: 'Terminal POS Industrial IP65',
        stock: 12,
        precio: '$320.000',
        estado: 'Disponible',
        imagen: 'https://sc04.alicdn.com/kf/H8daf5023c5c94950844801ea817f6d643.jpg',
    },
];

const SOLUCIONES = [
    {
        id: 's1',
        nombre: 'Gestor de Activos & Stock',
        descripcion: 'Centraliza existencias, lectura de códigos QR y alertas dinámicas de reposiciones críticas.',
        categoria: 'Módulo Principal',
        icono: 'cube-scan',
        pantalla: 'Productos',
        imagen: 'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        id: 's2',
        nombre: 'Red Multi-Almacén',
        descripcion: 'Supervisa la tasa de ocupación física y realiza transferencias de mercancía sin fricción.',
        categoria: 'Logística',
        icono: 'truck-fast-outline',
        pantalla: 'Almacenes',
        imagen: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        id: 's3',
        nombre: 'Control de Lotes & Caducidad',
        descripcion: 'Trazabilidad FEFO/FIFO automatizada para minimizar mermas en productos perecederos.',
        categoria: 'Calidad',
        icono: 'calendar-clock',
        pantalla: 'Lotes',
        imagen: 'https://images.pexels.com/photos/4386442/pexels-photo-4386442.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
        id: 's4',
        nombre: 'Inteligencia de Rotación (ABC)',
        descripcion: 'Prioriza automáticamente tus artículos de mayor rentabilidad para optimizar el flujo de caja.',
        categoria: 'Analítica',
        icono: 'finance',
        pantalla: 'Analitica',
        imagen: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
];

export default function InicioScreen({ navigation, route }) {
    const [nombreUsuario, setNombreUsuario] = useState('Usuario');

    useEffect(() => {
        const obtenerNombreUsuario = async () => {
            // 1. Verificamos si viene directamente en los parámetros de navegación (ej. route.params.user.nombre o route.params.nombreUsuario)
            const paramUser = route?.params?.user;
            if (paramUser && typeof paramUser === 'object' && paramUser.nombre) {
                setNombreUsuario(paramUser.nombre);
                return;
            }
            if (route?.params?.nombreUsuario) {
                setNombreUsuario(route.params.nombreUsuario);
                return;
            }
            if (route?.params?.usuario) {
                setNombreUsuario(route.params.usuario);
                return;
            }

            // 2. Si no viene en parámetros, intentamos buscarlo en AsyncStorage usando la sesión activa
            try {
                const activeEmail = await AsyncStorage.getItem('usuarioActivoEmail');
                if (activeEmail) {
                    const storedUser = await AsyncStorage.getItem(`user_${activeEmail}`);
                    if (storedUser) {
                        const parsedUser = JSON.parse(storedUser);
                        if (parsedUser && parsedUser.nombre) {
                            setNombreUsuario(parsedUser.nombre);
                        }
                    }
                }
            } catch (error) {
                console.log('Error al recuperar el usuario de AsyncStorage', error);
            }
        };

        obtenerNombreUsuario();
    }, [route?.params]);

    const navegarA = (nombrePantalla, params = {}) => {
        if (!navigation) {
            Alert.alert('StockVelia', `Navegando a: ${nombrePantalla}`);
            return;
        }

        try {
            navigation.navigate(nombrePantalla, params);
        } catch (error) {
            Alert.alert(
                'Módulo en Desarrollo',
                `La pantalla "${nombrePantalla}" aún no está configurada en el navegador.`
            );
        }
    };

    return (
        <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
            <ScrollView
                contentContainerStyle={styles.scrollContainer}
                showsVerticalScrollIndicator={false}
                bounces={true}
            >
                <View style={styles.pageHeader}>
                    <View style={styles.headerTitleRow}>
                        <View style={styles.headerIconContainer}>
                            <MaterialCommunityIcons name="swap-horizontal-bold" size={18} color="#6818A5" />
                        </View>
                        <Text style={styles.pageTitle}>Ecosistema de Operación</Text>
                    </View>

                    <Text style={styles.welcomeUserText}>
                        ¡Bienvenido, <Text style={styles.welcomeUserHighlight}>{nombreUsuario}</Text>!
                    </Text>

                    <Text style={styles.pageSubtitle}>Panel general de control, métricas y trazabilidad comercial</Text>
                </View>

                <View style={styles.heroCard}>
                    <View style={styles.heroBadge}>
                        <MaterialCommunityIcons name="pulse" size={16} color="#00E676" />
                        <Text style={styles.heroBadgeText}>SISTEMA ACTIVO</Text>
                    </View>

                    <Text style={styles.heroTitle}>
                        Acelera la operación de tu empresa con <Text style={styles.heroHighlight}>StockVelia</Text>
                    </Text>

                    <Text style={styles.heroDescription}>
                        Trazabilidad total, análisis de rotación y prevención de pérdidas en un solo lugar.
                    </Text>

                    <View style={styles.heroStatsContainer}>
                        <View style={styles.statBox}>
                            <MaterialCommunityIcons name="lightning-bolt-outline" size={20} color="#00E676" />
                            <Text style={styles.statNumber}>100%</Text>
                            <Text style={styles.statLabel}>Cloud Ready</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statBox}>
                            <MaterialCommunityIcons name="chart-box-outline" size={20} color="#00E676" />
                            <Text style={styles.statNumber}>Pareto</Text>
                            <Text style={styles.statLabel}>Matriz ABC</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statBox}>
                            <MaterialCommunityIcons name="radar" size={20} color="#00E676" />
                            <Text style={styles.statNumber}>24/7</Text>
                            <Text style={styles.statLabel}>Trazabilidad</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.seccionHeaderContainer}>
                    <View style={styles.seccionHeaderTop}>
                        <View style={styles.seccionTitleRow}>
                            <View style={styles.seccionIconContainer}>
                                <MaterialCommunityIcons name="package-variant-closed" size={16} color="#6818A5" />
                            </View>
                            <Text style={styles.seccionTitle}>Muestra de Productos</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.verTodosBtn}
                            onPress={() => navegarA('Productos')}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.verTodosTexto}>Ver inventario</Text>
                            <MaterialCommunityIcons name="chevron-right" size={16} color="#6818A5" />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.seccionLineDivider} />
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.horizontalScrollView}
                    contentContainerStyle={styles.horizontalScrollContent}
                >
                    {PRODUCTOS_DESTACADOS.map((prod) => (
                        <TouchableOpacity
                            key={prod.id}
                            activeOpacity={0.8}
                            onPress={() => navegarA('Productos', { productoSeleccionado: prod })}
                        >
                            <Surface style={styles.productCard} elevation={2}>
                                <Image source={{ uri: prod.imagen }} style={styles.productImage} />
                                <View style={styles.productBody}>
                                    <View style={styles.productBadgeRow}>
                                        <Text style={styles.productSku}>{prod.sku}</Text>
                                        <Badge
                                            style={[
                                                styles.stockBadge,
                                                { backgroundColor: prod.stock <= 5 ? '#FF9800' : '#4CAF50' }
                                            ]}
                                        >
                                            {prod.estado}
                                        </Badge>
                                    </View>
                                    <Text style={styles.productName} numberOfLines={2}>{prod.nombre}</Text>
                                    <View style={styles.productFooter}>
                                        <Text style={styles.productPrice}>{prod.precio}</Text>
                                        <Text style={styles.productStockText}>{prod.stock} unids.</Text>
                                    </View>
                                </View>
                            </Surface>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <View style={styles.seccionHeaderContainer}>
                    <View style={styles.seccionTitleRow}>
                        <View style={styles.seccionIconContainer}>
                            <MaterialCommunityIcons name="view-grid-plus" size={16} color="#6818A5" />
                        </View>
                        <Text style={styles.seccionTitle}>Soluciones Integrales</Text>
                    </View>
                    <View style={styles.seccionLineDivider} />
                </View>

                {SOLUCIONES.map((item) => (
                    <Card key={item.id} style={styles.card} mode="elevated">
                        <Card.Cover source={{ uri: item.imagen }} style={styles.cardImage} />
                        <Card.Content style={styles.cardContent}>
                            <View style={styles.categoryRow}>
                                <MaterialCommunityIcons name={item.icono} size={18} color="#6818A5" />
                                <Text style={styles.badgeText}>{item.categoria}</Text>
                            </View>

                            <Text style={styles.cardTitulo}>{item.nombre}</Text>
                            <Text style={styles.cardDescripcion}>{item.descripcion}</Text>
                        </Card.Content>

                        <Card.Actions style={styles.cardActions}>
                            <Button
                                mode="contained"
                                buttonColor="#6818A5"
                                textColor="#FFFFFF"
                                icon="arrow-right"
                                style={styles.btnDetalles}
                                labelStyle={styles.btnLabelCenter}
                                contentStyle={styles.btnContentCenter}
                                onPress={() => navegarA(item.pantalla)}
                            >
                                Explorar Módulo
                            </Button>
                        </Card.Actions>
                    </Card>
                ))}

                <TouchableRipple
                    style={styles.ctaRippleContainer}
                    borderRadius={16}
                    onPress={() => navegarA('NuevoProducto')}
                    rippleColor="rgba(104, 24, 165, 0.15)"
                >
                    <Surface style={styles.ctaCard} elevation={1}>
                        <View style={styles.ctaIconBadge}>
                            <MaterialCommunityIcons name="camera-enhance-outline" size={28} color="#6818A5" />
                        </View>
                        <View style={styles.ctaTextContainer}>
                            <Text style={styles.ctaTitle}>¿Necesitas registrar inventario?</Text>
                            <Text style={styles.ctaSubtitle}>
                                Toca aquí para capturar y registrar un nuevo producto en el sistema.
                            </Text>
                        </View>
                        <MaterialCommunityIcons name="plus-circle" size={26} color="#6818A5" />
                    </Surface>
                </TouchableRipple>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FAF7FC',
    },
    scrollContainer: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 40,
        flexGrow: 1,
    },
    pageHeader: {
        marginBottom: 20,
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
    welcomeUserText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#6E627E',
        marginTop: 6,
        paddingLeft: 42,
    },
    welcomeUserHighlight: {
        color: '#6818A5',
        fontWeight: '800',
    },
    pageSubtitle: {
        fontSize: 13,
        color: '#6E627E',
        marginTop: 2,
        fontWeight: '500',
        paddingLeft: 42,
    },
    heroCard: {
        backgroundColor: '#250146',
        borderRadius: 20,
        padding: 20,
        marginBottom: 26,
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(177, 74, 237, 0.2)',
    },
    heroBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 230, 118, 0.12)',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        alignSelf: 'flex-start',
        gap: 6,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: 'rgba(0, 230, 118, 0.25)',
    },
    heroBadgeText: {
        color: '#00E676',
        fontSize: 11,
        fontWeight: '900',
        letterSpacing: 0.6,
    },
    heroTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: '#FFFFFF',
        lineHeight: 26,
        marginBottom: 10,
        letterSpacing: -0.3,
    },
    heroHighlight: {
        color: '#B14AED',
    },
    heroDescription: {
        fontSize: 13,
        color: '#EBD3FF',
        lineHeight: 19,
        marginBottom: 20,
        fontWeight: '400',
    },
    heroStatsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 14,
        paddingVertical: 14,
        paddingHorizontal: 10,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
    },
    statBox: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
    },
    statNumber: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '800',
    },
    statLabel: {
        color: '#EBD3FF',
        fontSize: 10,
        fontWeight: '600',
    },
    statDivider: {
        width: 1,
        height: '70%',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
    },
    seccionHeaderContainer: {
        marginBottom: 12,
        marginTop: 6,
        gap: 12,
    },
    seccionHeaderTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    seccionTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    seccionIconContainer: {
        width: 28,
        height: 28,
        borderRadius: 8,
        backgroundColor: 'rgba(104, 24, 165, 0.08)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    seccionTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: '#130029',
        letterSpacing: -0.3,
    },
    verTodosBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },
    verTodosTexto: {
        fontSize: 12,
        fontWeight: '800',
        color: '#6818A5',
    },
    seccionLineDivider: {
        height: 1,
        backgroundColor: 'rgba(104, 24, 165, 0.08)',
        width: '100%',
    },
    horizontalScrollView: {
        marginHorizontal: -16,
        overflow: 'visible',
        marginBottom: 16,
    },
    horizontalScrollContent: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        gap: 14,
    },
    productCard: {
        width: 200,
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        overflow: 'hidden',
    },
    productImage: {
        width: '100%',
        height: 110,
    },
    productBody: {
        padding: 10,
    },
    productBadgeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    productSku: {
        fontSize: 10,
        fontWeight: '700',
        color: '#888888',
    },
    stockBadge: {
        fontSize: 9,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    productName: {
        fontSize: 13,
        fontWeight: '800',
        color: '#130029',
        height: 36,
    },
    productFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 6,
    },
    productPrice: {
        fontSize: 14,
        fontWeight: '900',
        color: '#6818A5',
    },
    productStockText: {
        fontSize: 11,
        color: '#666666',
    },
    card: {
        marginBottom: 16,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        overflow: 'hidden',
        elevation: 2,
    },
    cardImage: {
        height: 140,
    },
    cardContent: {
        padding: 16,
        justifyContent: 'center',
    },
    categoryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 6,
    },
    badgeText: {
        color: '#6818A5',
        fontSize: 11,
        fontWeight: '800',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    cardTitulo: {
        fontSize: 17,
        fontWeight: '800',
        color: '#130029',
        marginBottom: 4,
        letterSpacing: -0.2,
    },
    cardDescripcion: {
        fontSize: 13,
        color: '#666666',
        lineHeight: 18,
    },
    cardActions: {
        paddingHorizontal: 16,
        paddingBottom: 16,
        justifyContent: 'center',
    },
    btnDetalles: {
        borderRadius: 10,
        width: '100%',
    },
    btnContentCenter: {
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnLabelCenter: {
        fontWeight: '700',
        fontSize: 13,
    },
    ctaRippleContainer: {
        marginTop: 8,
        borderRadius: 16,
        overflow: 'hidden',
    },
    ctaCard: {
        backgroundColor: '#F3E8FF',
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        borderWidth: 1,
        borderColor: '#EBD3FF',
    },
    ctaIconBadge: {
        width: 42,
        height: 42,
        borderRadius: 12,
        backgroundColor: 'rgba(104, 24, 165, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    ctaTextContainer: {
        flex: 1,
    },
    ctaTitle: {
        fontSize: 14,
        fontWeight: '800',
        color: '#130029',
    },
    ctaSubtitle: {
        fontSize: 11,
        color: '#6E627E',
        marginTop: 2,
        lineHeight: 15,
    },
});