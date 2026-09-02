import React, { useState } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import { SegmentedButtons, Text, Surface } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import ItemSolicitud from '../components/ItemSolicitud';

const MOCK_SOLICITUDES = [
    { id: '1', titulo: 'Pedido #101 - Insumos', cantidad: 15, estado: 'Pendiente', prioritario: false },
    { id: '2', titulo: 'Pedido #102 - Empaques', cantidad: 50, estado: 'Aprobado', prioritario: true },
    { id: '3', titulo: 'Pedido #103 - Etiquetas', cantidad: 200, estado: 'Rechazado', prioritario: false },
    { id: '4', titulo: 'Pedido #104 - Materia Prima', cantidad: 80, estado: 'Pendiente', prioritario: true },
];

export default function SolicitudesScreen({ navigation }) {
    const [filter, setFilter] = useState('Pendiente');

    const handleFilterChange = async (value) => {
        setFilter(value);
        await Haptics.selectionAsync();
    };

    const filteredItems = MOCK_SOLICITUDES.filter(
        item => item.estado.toLowerCase() === filter.toLowerCase()
    );

    const pendientesCount = MOCK_SOLICITUDES.filter(i => i.estado === 'Pendiente').length;

    return (
        <View style={styles.container}>
            <Surface style={styles.banner} elevation={1}>
                <View style={styles.bannerTextGroup}>
                    <Text style={styles.bannerTitle}>Gestión de Aprobaciones</Text>
                    <Text style={styles.bannerSubtitle}>Tienes {pendientesCount} solicitudes pendientes por revisar</Text>
                </View>
                <MaterialCommunityIcons name="clipboard-text-clock" size={32} color="#6818A5" />
            </Surface>

            <SegmentedButtons
                value={filter}
                onValueChange={handleFilterChange}
                buttons={[
                    { value: 'Pendiente', label: 'Pendientes', showSelectedCheck: true },
                    { value: 'Aprobado', label: 'Aprobados', showSelectedCheck: true },
                    { value: 'Rechazado', label: 'Rechazados', showSelectedCheck: true },
                ]}
                style={styles.filters}
                theme={{ colors: { secondaryContainer: '#EBD3FF', onSecondaryContainer: '#250146' } }}
            />

            <FlatList
                data={filteredItems}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <ItemSolicitud
                        item={item}
                        onPress={(selectedItem) => navigation.navigate('DetalleSolicitud', { solicitud: selectedItem })}
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <MaterialCommunityIcons name="check-all" size={48} color="#B14AED" />
                        <Text style={styles.emptyTitle}>Sin registros</Text>
                        <Text style={styles.emptyText}>No hay solicitudes registradas bajo el estado "{filter}".</Text>
                    </View>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FAF7FC',
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    banner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 14,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(104, 24, 165, 0.08)',
    },
    bannerTextGroup: {
        flex: 1,
    },
    bannerTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: '#130029',
    },
    bannerSubtitle: {
        fontSize: 12,
        color: '#6E627E',
        marginTop: 2,
    },
    filters: {
        marginBottom: 16,
    },
    listContent: {
        paddingBottom: 20,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 40,
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#250146',
        marginTop: 8,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 4,
        color: '#6E627E',
        fontSize: 13,
    },
});