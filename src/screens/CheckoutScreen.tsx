import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    TextInput,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { ChevronLeft, CreditCard, Wallet, Banknote, ShieldCheck } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../theme/Colors';

const CheckoutScreen = ({ navigation }: any) => {
    const insets = useSafeAreaInsets();
    const [selectedMethod, setSelectedMethod] = useState('card');
    const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '' });

    const paymentMethods = [
        { id: 'card', name: 'Credit / Debit Card', icon: CreditCard, subtitle: 'Visa, Mastercard, RuPay' },
        { id: 'upi', name: 'Google Pay / PhonePe', icon: Wallet, subtitle: 'UPI Payment' },
        { id: 'wallet', name: 'Paytm Wallet', icon: Wallet, subtitle: 'Fast and easy payment' },
        { id: 'netbanking', name: 'Net Banking', icon: Banknote, subtitle: 'All Indian Banks' },
    ];

    const banks = ['HDFC Bank', 'ICICI Bank', 'SBI Bank', 'Axis Bank'];

    return (
        <SafeAreaView style={styles.container}>
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color={Colors.white} size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Checkout</Text>
                <View style={{ width: 40 }} />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.content}>
                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryTitle}>Payment Summary</Text>
                        <View style={styles.row}>
                            <Text style={styles.label}>Meal Order</Text>
                            <Text style={styles.value}>₹830.65</Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.label}>Taxes & Fees</Text>
                            <Text style={styles.value}>₹30.00</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.row}>
                            <Text style={styles.totalLabel}>Total Payable</Text>
                            <Text style={styles.totalValue}>₹860.65</Text>
                        </View>
                    </View>

                    <Text style={styles.sectionTitle}>Select Payment Method</Text>

                    {paymentMethods.map((method) => {
                        const Icon = method.icon;
                        const isSelected = selectedMethod === method.id;
                        return (
                            <View key={method.id}>
                                <TouchableOpacity
                                    style={[styles.methodItem, isSelected && styles.selectedMethod]}
                                    onPress={() => setSelectedMethod(method.id)}
                                >
                                    <View style={styles.methodIcon}>
                                        <Icon color={isSelected ? Colors.primary : Colors.grey} size={24} />
                                    </View>
                                    <View style={styles.methodInfo}>
                                        <Text style={[styles.methodName, isSelected && styles.selectedMethodText]}>{method.name}</Text>
                                        <Text style={styles.methodSub}>{method.subtitle}</Text>
                                    </View>
                                    <View style={[styles.radio, isSelected && styles.radioActive]}>
                                        {isSelected && <View style={styles.radioInner} />}
                                    </View>
                                </TouchableOpacity>

                                {/* Conditional Inputs for Card */}
                                {isSelected && method.id === 'card' && (
                                    <View style={styles.cardInputSection}>
                                        <TextInput
                                            style={styles.input}
                                            placeholder="Card Number (0000 0000 0000 0000)"
                                            keyboardType="number-pad"
                                            maxLength={16}
                                            placeholderTextColor={Colors.grey}
                                        />
                                        <View style={{ flexDirection: 'row', marginTop: 15 }}>
                                            <TextInput
                                                style={[styles.input, { flex: 1, marginRight: 10 }]}
                                                placeholder="MM/YY"
                                                keyboardType="number-pad"
                                                maxLength={5}
                                                placeholderTextColor={Colors.grey}
                                            />
                                            <TextInput
                                                style={[styles.input, { flex: 1 }]}
                                                placeholder="CVV"
                                                keyboardType="number-pad"
                                                maxLength={3}
                                                placeholderTextColor={Colors.grey}
                                                secureTextEntry
                                            />
                                        </View>
                                    </View>
                                )}

                                {/* Conditional Selector for Net Banking */}
                                {isSelected && method.id === 'netbanking' && (
                                    <View style={styles.cardInputSection}>
                                        <Text style={styles.labelSmall}>Select your bank</Text>
                                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
                                            {banks.map(bank => (
                                                <TouchableOpacity key={bank} style={styles.bankChip}>
                                                    <Text style={styles.bankText}>{bank}</Text>
                                                </TouchableOpacity>
                                            ))}
                                        </ScrollView>
                                    </View>
                                )}
                            </View>
                        );
                    })}

                    <View style={styles.secureBanner}>
                        <ShieldCheck size={16} color="#10B981" />
                        <Text style={styles.secureText}>100% Secure Payments with Encryption</Text>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
                <TouchableOpacity
                    style={styles.payBtn}
                    onPress={() => navigation.navigate('Review')}
                >
                    <Text style={styles.payText}>Proceed to Pay ₹860.65</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F7FF',
    },
    header: {
        backgroundColor: Colors.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        paddingBottom: 30,
    },
    headerTitle: {
        color: Colors.white,
        fontSize: 20,
        fontWeight: 'bold',
    },
    backBtn: { width: 40 },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    summaryCard: {
        backgroundColor: Colors.white,
        borderRadius: 20,
        padding: 20,
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 3,
    },
    summaryTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.dark, marginBottom: 15 },
    row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    label: { color: Colors.grey, fontSize: 14 },
    value: { color: Colors.dark, fontSize: 14, fontWeight: '500' },
    divider: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 15 },
    totalLabel: { fontSize: 16, fontWeight: 'bold', color: Colors.dark },
    totalValue: { fontSize: 18, fontWeight: 'bold', color: Colors.primary },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.dark, marginBottom: 15 },
    methodItem: {
        backgroundColor: Colors.white,
        borderRadius: 15,
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'transparent',
        marginBottom: 10,
    },
    selectedMethod: {
        borderColor: Colors.primary,
        backgroundColor: '#EEF2FF',
        marginBottom: 0,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
    },
    methodIcon: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: '#F8FAFC',
        justifyContent: 'center',
        alignItems: 'center',
    },
    methodInfo: { flex: 1, marginLeft: 15 },
    methodName: { fontSize: 15, fontWeight: '600', color: Colors.dark },
    selectedMethodText: { color: Colors.primary },
    methodSub: { fontSize: 12, color: Colors.grey, marginTop: 2 },
    radio: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#CBD5E1',
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioActive: { borderColor: Colors.primary },
    radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },
    cardInputSection: {
        backgroundColor: '#EEF2FF',
        marginHorizontal: 0,
        padding: 15,
        paddingTop: 10,
        borderBottomLeftRadius: 15,
        borderBottomRightRadius: 15,
        borderColor: Colors.primary,
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderBottomWidth: 1,
        marginBottom: 15,
    },
    input: {
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 10,
        padding: 12,
        fontSize: 14,
        color: Colors.dark,
    },
    labelSmall: {
        fontSize: 12,
        color: Colors.grey,
        fontWeight: 'bold',
    },
    bankChip: {
        backgroundColor: Colors.white,
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 10,
        marginRight: 10,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    bankText: {
        fontSize: 13,
        fontWeight: '600',
        color: Colors.dark,
    },
    secureBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
    },
    secureText: {
        fontSize: 12,
        color: '#10B981',
        marginLeft: 8,
        fontWeight: '600',
    },
    footer: {
        padding: 20,
        backgroundColor: Colors.white,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
    },
    payBtn: {
        backgroundColor: Colors.primary,
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    payText: { color: Colors.white, fontSize: 16, fontWeight: 'bold' },
});

export default CheckoutScreen;
