import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, Alert, KeyboardAvoidingView, Platform, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, TextInput, Button, Surface } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function RegisterScreen({ navigation }) {
    const [nombre, setNombre] = useState('');
    const [negocio, setNegocio] = useState('');
    const [telefono, setTelefono] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [secureText, setSecureText] = useState(true);
    const [secureConfirmText, setSecureConfirmText] = useState(true);

    const handleRegister = async () => {
        if (!nombre.trim() || !negocio.trim() || !telefono.trim() || !email.trim() || !password || !confirmPassword) {
            Alert.alert('Campos incompletos', 'Por favor llena todos los campos del formulario.');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('Error de contraseña', 'Las contraseñas no coinciden.');
            return;
        }

        try {
            const formattedEmail = email.trim().toLowerCase();
            const storageKey = `user_${formattedEmail}`;

            const existingUser = await AsyncStorage.getItem(storageKey);
            if (existingUser) {
                Alert.alert('Correo ya registrado', 'Ya existe una cuenta asociada a este correo electrónico.');
                return;
            }

            const userData = {
                nombre: nombre.trim(),
                negocio: negocio.trim(),
                telefono: telefono.trim(),
                email: formattedEmail,
                password
            };

            await AsyncStorage.setItem(storageKey, JSON.stringify(userData));

            Alert.alert(
                '¡Registro Exitoso!',
                'Tu cuenta y negocio han sido registrados correctamente. Ahora puedes iniciar sesión.',
                [{ text: 'OK', onPress: () => navigation.goBack() }]
            );
        } catch (error) {
            Alert.alert('Error', 'No se pudo guardar el registro localmente.');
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
                        <Text style={styles.appSubtitle}>Crea tu cuenta comercial</Text>
                    </View>

                    <Surface style={styles.card} elevation={2}>
                        <Text style={styles.cardTitle}>Registro</Text>
                        <Text style={styles.cardSubtitle}>Ingresa los datos para dar de alta tu comercio</Text>

                        <TextInput
                            label="Nombre completo"
                            value={nombre}
                            onChangeText={setNombre}
                            mode="outlined"
                            style={styles.input}
                            outlineColor="#E2D9EE"
                            activeOutlineColor="#6818A5"
                            left={<TextInput.Icon icon="account-outline" color="#8A7A9E" />}
                        />

                        <TextInput
                            label="Nombre del Negocio / Empresa"
                            value={negocio}
                            onChangeText={setNegocio}
                            mode="outlined"
                            style={styles.input}
                            outlineColor="#E2D9EE"
                            activeOutlineColor="#6818A5"
                            left={<TextInput.Icon icon="storefront-outline" color="#8A7A9E" />}
                        />

                        <TextInput
                            label="Teléfono / Celular"
                            value={telefono}
                            onChangeText={setTelefono}
                            mode="outlined"
                            keyboardType="phone-pad"
                            style={styles.input}
                            outlineColor="#E2D9EE"
                            activeOutlineColor="#6818A5"
                            left={<TextInput.Icon icon="phone-outline" color="#8A7A9E" />}
                        />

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

                        <TextInput
                            label="Confirmar contraseña"
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            mode="outlined"
                            secureTextEntry={secureConfirmText}
                            style={styles.input}
                            outlineColor="#E2D9EE"
                            activeOutlineColor="#6818A5"
                            left={<TextInput.Icon icon="lock-check-outline" color="#8A7A9E" />}
                            right={
                                <TextInput.Icon
                                    icon={secureConfirmText ? "eye-off-outline" : "eye-outline"}
                                    color="#8A7A9E"
                                    onPress={() => setSecureConfirmText(!secureConfirmText)}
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
                            onPress={handleRegister}
                        >
                            Completar Registro
                        </Button>

                        <View style={styles.footerRow}>
                            <Text style={styles.footerText}>¿Ya tienes una cuenta? </Text>
                            <Text
                                style={styles.linkText}
                                onPress={() => navigation.goBack()}
                            >
                                Inicia sesión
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
        marginBottom: 20,
    },
    logoImage: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
        marginBottom: 8,
    },
    appName: {
        fontSize: 24,
        fontWeight: '900',
        color: '#130029',
        letterSpacing: -0.5,
    },
    appSubtitle: {
        fontSize: 13,
        color: '#6E627E',
        marginTop: 4,
        fontWeight: '500',
        textAlign: 'center',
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
        marginBottom: 16,
    },
    input: {
        marginBottom: 14,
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