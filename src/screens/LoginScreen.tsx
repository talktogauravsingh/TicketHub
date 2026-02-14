import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../theme/Colors';

const LoginScreen = ({ navigation }: any) => {
    const insets = useSafeAreaInsets();
    const [phoneNumber, setPhoneNumber] = useState('');

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 50 }]}>
                    <Text style={styles.title}>Welcome back!</Text>
                    <Text style={styles.subtitle}>Please login to your account to continue</Text>

                    <View style={styles.inputSection}>
                        <Text style={styles.label}>Mobile Number</Text>
                        <View style={styles.phoneInputContainer}>
                            <View style={styles.countryCode}>
                                <Text style={styles.countryCodeText}>+91</Text>
                            </View>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter mobile number"
                                keyboardType="phone-pad"
                                value={phoneNumber}
                                onChangeText={setPhoneNumber}
                                maxLength={10}
                                placeholderTextColor={Colors.grey}
                            />
                        </View>
                    </View>

                    <TouchableOpacity
                        style={[styles.button, !phoneNumber && styles.buttonDisabled]}
                        onPress={() => navigation.navigate('OTP')}
                        disabled={!phoneNumber}
                    >
                        <Text style={styles.buttonText}>Get OTP</Text>
                    </TouchableOpacity>

                    <View style={styles.footer}>
                        <Text style={styles.footerText}>By continuing, you agree to our </Text>
                        <TouchableOpacity>
                            <Text style={styles.linkText}>Terms & Conditions</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    content: {
        paddingHorizontal: 30,
        flexGrow: 1,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.dark,
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.grey,
        marginBottom: 40,
    },
    inputSection: {
        marginBottom: 30,
    },
    label: {
        fontSize: 14,
        color: Colors.dark,
        marginBottom: 10,
        fontWeight: '500',
    },
    phoneInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        backgroundColor: '#F8FAFC',
        height: 56,
    },
    countryCode: {
        paddingHorizontal: 15,
        borderRightWidth: 1,
        borderRightColor: '#E2E8F0',
    },
    countryCodeText: {
        fontSize: 16,
        color: Colors.dark,
        fontWeight: 'bold',
    },
    input: {
        flex: 1,
        paddingHorizontal: 15,
        fontSize: 16,
        color: Colors.dark,
    },
    button: {
        backgroundColor: Colors.primary,
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
    },
    buttonDisabled: {
        backgroundColor: '#CBD5E1',
    },
    buttonText: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
    footer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginTop: 'auto',
        paddingBottom: 30,
    },
    footerText: {
        color: Colors.grey,
        fontSize: 12,
    },
    linkText: {
        color: Colors.primary,
        fontSize: 12,
        fontWeight: '600',
    },
});

export default LoginScreen;
