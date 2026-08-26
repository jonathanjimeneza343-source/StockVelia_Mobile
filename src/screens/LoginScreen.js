import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, Alert, KeyboardAvoidingView, Platform, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, TextInput, Button, Surface } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [secureText, setSecureText] = useState(true);

    const handleLogin = async () => {
        if (!email.trim() || !password) {
            Alert.alert('Campos incompletos', 'Por favor ingresa tu correo y contraseña.');
            return;
        }

        try {
            const formattedEmail = email.trim().toLowerCase();
            const storedUser = await AsyncStorage.getItem(`user_${formattedEmail}`);

            if (!storedUser) {
                Alert.alert(
                    'Cuenta no encontrada',
                    'El correo ingresado no tiene una cuenta asociada. Por favor regístrate primero.',
                    [
                        { text: 'Cancelar', style: 'cancel' },
                        { text: 'Ir a Registrarse', onPress: () => navigation.navigate('Register') }
                    ]
                );
                return;
            }

            const userData = JSON.parse(storedUser);

            if (userData.password !== password) {
                Alert.alert('Contraseña incorrecta', 'La contraseña ingresada no es válida.');
                return;
            }

            await AsyncStorage.setItem('usuarioActivoEmail', formattedEmail);

            navigation.replace('MainTabs', { user: userData });

        } catch (error) {
            Alert.alert('Error', 'Ocurrió un error al verificar los datos de acceso.');
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

                    <View style={styles.headerContainer}>
                        <Image
                            source={require('../../assets/image.png')}
                            style={styles.logoImage}
                        />
                        <Text style={styles.appName}>StockVelia</Text>
                        <Text style={styles.appSubtitle}>Control inteligente de inventarios</Text>
                    </View>

                    <Surface style={styles.card} elevation={2}>
                        <Text style={styles.cardTitle}>Iniciar Sesión</Text>
                        <Text style={styles.cardSubtitle}>Ingresa tus credenciales para continuar</Text>

                        <TextInput
                            label="Correo electrónico"
                            value={email}
                            onChangeText={setEmail}
                            mode="outlined"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            style={styles.input}
                            outlineColor="#E2D9EE"
                            activeOutlineColor="#6818A5"
                            left={<TextInput.Icon icon="email-outline" color="#8A7A9E" />}
                        />

                        <TextInput
                            label="Contraseña"
                            value={password}
                            onChangeText={setPassword}
                            mode="outlined"
                            secureTextEntry={secureText}
                            style={styles.input}
                            outlineColor="#E2D9EE"
                            activeOutlineColor="#6818A5"
                            left={<TextInput.Icon icon="lock-outline" color="#8A7A9E" />}
                            right={
                                <TextInput.Icon
                                    icon={secureText ? "eye-off-outline" : "eye-outline"}
                                    color="#8A7A9E"
                                    onPress={() => setSecureText(!secureText)}
                                />
                            }
                        />

                        <Button
                            mode="contained"
                            buttonColor="#6818A5"
                            textColor="#FFFFFF"
                            style={styles.button}
                            contentStyle={styles.buttonContent}
                            labelStyle={styles.buttonLabel}
                            onPress={handleLogin}
                        >
                            Ingresar
                        </Button>

                        <View style={styles.footerRow}>
                            <Text style={styles.footerText}>¿No tienes una cuenta? </Text>
                            <Text
                                style={styles.linkText}
                                onPress={() => navigation.navigate('Register')}
                            >
                                Regístrate aquí
                            </Text>
                        </View>
                    </Surface>

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FAF7FC',
    },
    container: {
        flexGrow: 1,
        padding: 20,
        justifyContent: 'center',
    },
    headerContainer: {
        alignItems: 'center',
        marginBottom: 24,
    },
    logoImage: {
        width: 68,
        height: 68,
        resizeMode: 'contain',
        marginBottom: 10,
    },
    appName: {
        fontSize: 28,
        fontWeight: '900',
        color: '#130029',
        letterSpacing: -0.5,
    },
    appSubtitle: {
        fontSize: 14,
        color: '#6E627E',
        marginTop: 4,
        fontWeight: '500',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: '#130029',
        marginBottom: 4,
    },
    cardSubtitle: {
        fontSize: 13,
        color: '#6E627E',
        marginBottom: 20,
    },
    input: {
        marginBottom: 16,
        backgroundColor: '#FFFFFF',
        fontSize: 14,
    },
    button: {
        marginTop: 8,
        borderRadius: 12,
    },
    buttonContent: {
        height: 48,
    },
    buttonLabel: {
        fontSize: 15,
        fontWeight: '700',
    },
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 20,
    },
    footerText: {
        fontSize: 13,
        color: '#6E627E',
    },
    linkText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#6818A5',
    },
});