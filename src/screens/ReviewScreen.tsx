import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { Colors } from '../theme/Colors';

const ReviewScreen = ({ navigation }: any) => {
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color={Colors.white} size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Review Order</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 100 }]} showsVerticalScrollIndicator={false}>
                {/* Order Items */}
                <View style={styles.section}>
                    <Text style={styles.sectionHeaderLabel}>Order Items</Text>
                    <View style={styles.itemRow}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.itemName}>1 x Aloo Tikki Meal Combo</Text>
                            <Text style={styles.itemPrice}>₹380.55</Text>
                        </View>
                        <View style={styles.qtyControl}>
                            <TouchableOpacity style={styles.qtyBtn}><Text style={styles.qtySymbol}>-</Text></TouchableOpacity>
                            <Text style={styles.qtyVal}>1</Text>
                            <TouchableOpacity style={styles.qtyBtn}><Text style={styles.qtySymbol}>+</Text></TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.itemRow}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.itemName}>1 x Exotic Vegetable with Plum Cake</Text>
                            <Text style={styles.itemPrice}>₹450.10</Text>
                        </View>
                        <View style={styles.qtyControl}>
                            <TouchableOpacity style={styles.qtyBtn}><Text style={styles.qtySymbol}>-</Text></TouchableOpacity>
                            <Text style={styles.qtyVal}>1</Text>
                            <TouchableOpacity style={styles.qtyBtn}><Text style={styles.qtySymbol}>+</Text></TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Item Total</Text>
                        <Text style={styles.priceValue}>₹830.65</Text>
                    </View>
                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>GST</Text>
                        <Text style={styles.priceValue}>₹30.00</Text>
                    </View>
                    <View style={[styles.priceRow, { marginTop: 15 }]}>
                        <Text style={styles.totalLabel}>Total Amount</Text>
                        <Text style={styles.totalValue}>₹860.65</Text>
                    </View>
                </View>

                {/* Flight Summary */}
                <View style={styles.section}>
                    <Text style={styles.sectionHeaderLabel}>Flight Summary</Text>
                    <View style={styles.flightDetailCard}>
                        <View style={styles.rowBetween}>
                            <View>
                                <Text style={styles.cityName}>Delhi (DEL)</Text>
                                <Text style={styles.dateText}>20 Dec 2023</Text>
                            </View>
                            <View style={{ alignItems: 'flex-end' }}>
                                <Text style={styles.cityName}>Dhaka (DAC)</Text>
                                <Text style={styles.dateText}>9:00AM - 11:20AM</Text>
                            </View>
                        </View>
                        <View style={styles.dividerDashed} />
                        <View style={styles.rowBetween}>
                            <Text style={styles.airlineName}>IndiGo - 6E7357</Text>
                            <Text style={styles.airlineLogoText}>IndiGo</Text>
                        </View>
                    </View>
                </View>

                {/* Payment & Contact */}
                <View style={styles.rowBetweenSection}>
                    <View style={[styles.miniCard, { marginRight: 10 }]}>
                        <Text style={styles.miniLabel}>Payment</Text>
                        <Text style={styles.miniValue}>Credit Card</Text>
                        <Text style={styles.miniSub}>**** 0018</Text>
                    </View>
                    <View style={styles.miniCard}>
                        <Text style={styles.miniLabel}>Contact</Text>
                        <Text style={styles.miniValue}>Vaishali</Text>
                        <Text style={styles.miniSub}>+91 95697 23145</Text>
                    </View>
                </View>
            </ScrollView>

            <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
                <TouchableOpacity
                    style={styles.placeOrderBtn}
                    onPress={() => navigation.navigate('Success')}
                >
                    <Text style={styles.placeOrderText}>Confirm & Place Order</Text>
                </TouchableOpacity>
            </View>
        </View>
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
        paddingBottom: 25,
    },
    backBtn: { width: 40 },
    headerTitle: {
        color: Colors.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
    content: {
        padding: 20,
    },
    section: {
        backgroundColor: Colors.white,
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
    sectionHeaderLabel: {
        fontSize: 12,
        color: Colors.grey,
        fontWeight: 'bold',
        marginBottom: 15,
        textTransform: 'uppercase',
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    itemName: {
        fontSize: 14,
        color: Colors.dark,
        fontWeight: '500',
    },
    itemPrice: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.primary,
        marginTop: 2,
    },
    qtyControl: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.primary,
        borderRadius: 8,
        padding: 2,
    },
    qtyBtn: {
        width: 26,
        height: 26,
        justifyContent: 'center',
        alignItems: 'center',
    },
    qtySymbol: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
    qtyVal: {
        color: Colors.white,
        paddingHorizontal: 10,
        fontSize: 14,
        fontWeight: 'bold',
    },
    divider: {
        height: 1,
        backgroundColor: '#F1F5F9',
        marginVertical: 15,
    },
    dividerDashed: {
        height: 1,
        backgroundColor: '#F1F5F9',
        marginVertical: 12,
        borderStyle: 'dashed',
        borderWidth: 0.5,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    priceLabel: {
        color: Colors.grey,
        fontSize: 14,
    },
    priceValue: {
        color: Colors.dark,
        fontSize: 14,
        fontWeight: '600',
    },
    totalLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.dark,
    },
    totalValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.primary,
    },
    flightDetailCard: {
        padding: 5,
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cityName: {
        fontSize: 15,
        fontWeight: 'bold',
        color: Colors.dark,
    },
    dateText: {
        fontSize: 12,
        color: Colors.grey,
        marginTop: 2,
    },
    airlineName: {
        fontSize: 13,
        color: Colors.dark,
        fontWeight: '500',
    },
    airlineLogoText: {
        fontSize: 16,
        color: Colors.primary,
        fontWeight: 'bold',
    },
    rowBetweenSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    miniCard: {
        flex: 1,
        backgroundColor: Colors.white,
        borderRadius: 18,
        padding: 15,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    miniLabel: {
        fontSize: 10,
        color: Colors.grey,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        marginBottom: 6,
    },
    miniValue: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Colors.dark,
    },
    miniSub: {
        fontSize: 12,
        color: Colors.grey,
        marginTop: 2,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        backgroundColor: Colors.white,
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -5 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 8,
    },
    placeOrderBtn: {
        backgroundColor: Colors.primary,
        height: 56,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5,
    },
    placeOrderText: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default ReviewScreen;
