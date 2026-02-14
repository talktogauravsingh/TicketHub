import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, Share2 } from 'lucide-react-native';
import { Colors } from '../theme/Colors';

const { width } = Dimensions.get('window');

const TicketScreen = ({ navigation }: any) => {
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color={Colors.white} size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Booking ID - GOFLDMT</Text>
                <TouchableOpacity style={styles.shareBtn}>
                    <Share2 color={Colors.white} size={22} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 40 }]} showsVerticalScrollIndicator={false}>
                <View style={styles.blueSection}>
                    <View style={styles.routeHeader}>
                        <View>
                            <Text style={styles.cityCode}>DEL</Text>
                            <Text style={styles.cityName}>New Delhi</Text>
                        </View>
                        <View style={styles.durationContainer}>
                            <Text style={styles.durationText}>— 2h 50m —></Text>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={styles.cityCode}>DAC</Text>
                            <Text style={styles.cityName}>Dhaka</Text>
                        </View>
                    </View>
                    <View style={[styles.routeHeader, { marginTop: 25 }]}>
                        <View>
                            <Text style={styles.dateTimeLabel}>Mon, 20 Dec 2023</Text>
                            <Text style={styles.dateTimeValue}>09:00 PM</Text>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={styles.dateTimeLabel}>Mon, 20 Dec 2023</Text>
                            <Text style={styles.dateTimeValue}>11:20 PM</Text>
                        </View>
                    </View>
                </View>

                {/* Ticket Card */}
                <View style={styles.ticketCard}>
                    <View style={styles.airlineInfo}>
                        <View>
                            <Text style={styles.airlineName}>IndiGo - 6E7357</Text>
                            <Text style={styles.pnrText}>PNR: <Text style={{ fontWeight: 'bold', color: Colors.dark }}>PPCVVF</Text></Text>
                        </View>
                        <Text style={styles.airlineLogoText}>IndiGo</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.locationDetailRow}>
                        <View style={{ flex: 1.2 }}>
                            <Text style={styles.locLabel}>Delhi (DEL)</Text>
                            <Text style={styles.terminalLabel}>Terminal 01</Text>
                            <Text style={styles.airportName}>Indiara Gandhi {'\n'}International Airport</Text>
                        </View>
                        <View style={{ flex: 1, alignItems: 'flex-end' }}>
                            <Text style={styles.locLabel}>Dhaka (DAC)</Text>
                            <Text style={styles.terminalLabel}>Terminal 03</Text>
                            <Text style={styles.airportName}>Hazrat Shahjalal {'\n'}International Airport</Text>
                        </View>
                    </View>

                    <View style={styles.metaGrid}>
                        <View style={styles.metaItem}>
                            <Text style={styles.metaLabel}>Seat No.</Text>
                            <Text style={styles.metaValue}>24C</Text>
                        </View>
                        <View style={styles.metaItem}>
                            <Text style={styles.metaLabel}>Class</Text>
                            <Text style={styles.metaValue}>Economy</Text>
                        </View>
                        <View style={styles.metaItem}>
                            <Text style={styles.metaLabel}>Baggage</Text>
                            <Text style={styles.metaValue}>25 kg</Text>
                        </View>
                        <View style={styles.metaItem}>
                            <Text style={styles.metaLabel}>Trip Type</Text>
                            <Text style={styles.metaValue}>One Way</Text>
                        </View>
                    </View>

                    <View style={styles.barcodeWrapper}>
                        <View style={styles.barcodeLines}>
                            {[...Array(40)].map((_, i) => (
                                <View key={i} style={[styles.barcodeLine, { width: (i % 3 === 0 ? 3 : 1.5), opacity: (i % 5 === 0 ? 0.6 : 1) }]} />
                            ))}
                        </View>
                        <Text style={styles.barcodeText}>1011 0010 1101 0101</Text>
                    </View>
                </View>

                <TouchableOpacity style={styles.downloadBtn}>
                    <Text style={styles.downloadBtnText}>Download Ticket</Text>
                </TouchableOpacity>

                {/* Meal Preferences */}
                <View style={styles.detailsSection}>
                    <View style={styles.sectionHeader}>
                        <View>
                            <Text style={styles.detailsLabel}>Meal Preference</Text>
                            <Text style={styles.detailsValue}>Yes <Text style={styles.detailsSubText}>(Added after booking)</Text></Text>
                        </View>
                        <TouchableOpacity
                            style={styles.addMealBtn}
                            onPress={() => navigation.navigate('Meals')}
                        >
                            <Text style={styles.addMealText}>Add More Meal</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.dividerThin} />

                    <View style={styles.rowBetween}>
                        <Text style={styles.mealTitle}>Meal Items</Text>
                        <TouchableOpacity><Text style={styles.orderLink}>Order Details</Text></TouchableOpacity>
                    </View>
                    <Text style={styles.mealItem}>• 1 x Aloo Tikki Meal Combo</Text>
                    <Text style={styles.mealItem}>• 1 x Exotic Vegetable with Plum Cake</Text>
                </View>

                {/* Payment Summary */}
                <View style={styles.detailsSection}>
                    <Text style={styles.detailsLabel}>Payment Details</Text>
                    <View style={[styles.rowBetween, { marginTop: 10 }]}>
                        <Text style={styles.payLabel}>Ticket Price</Text>
                        <Text style={styles.payVal}>₹2345.56</Text>
                    </View>
                    <View style={styles.rowBetween}>
                        <Text style={styles.payLabel}>Convenience Fee</Text>
                        <Text style={styles.payVal}>₹45.41</Text>
                    </View>
                    <View style={styles.rowBetween}>
                        <Text style={styles.payLabel}>GST</Text>
                        <Text style={styles.payVal}>₹52.79</Text>
                    </View>
                    <View style={[styles.rowBetween, { marginTop: 10, borderTopWidth: 1, borderTopColor: '#F1F5F9', paddingTop: 10 }]}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalVal}>₹2443.76</Text>
                    </View>

                    <View style={styles.methodCard}>
                        <Text style={styles.methodLabel}>Payment Method</Text>
                        <Text style={styles.methodValue}>ICICI Bank Credit Card - 0094</Text>
                    </View>
                </View>

                <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.cancelBtn}>
                        <Text style={styles.cancelText}>Cancel Ticket</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.supportBtn}>
                        <Text style={styles.supportText}>Need Support?</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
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
    shareBtn: { width: 40, alignItems: 'flex-end' },
    headerTitle: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: '600',
    },
    content: {},
    blueSection: {
        backgroundColor: Colors.primary,
        padding: 25,
        paddingBottom: 60,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    routeHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cityCode: {
        color: Colors.white,
        fontSize: 28,
        fontWeight: 'bold',
    },
    cityName: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 13,
        marginTop: 2,
    },
    durationContainer: { alignItems: 'center' },
    durationText: { color: 'rgba(255,255,255,0.8)', fontSize: 13 },
    dateTimeLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 12 },
    dateTimeValue: { color: Colors.white, fontSize: 17, fontWeight: 'bold', marginTop: 4 },
    ticketCard: {
        backgroundColor: Colors.white,
        marginHorizontal: 20,
        marginTop: -40,
        borderRadius: 24,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 8,
    },
    airlineInfo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    airlineName: { fontSize: 15, fontWeight: 'bold', color: Colors.dark },
    pnrText: { fontSize: 13, color: Colors.grey, marginTop: 4 },
    airlineLogoText: { color: Colors.primary, fontWeight: '900', fontSize: 20 },
    divider: { height: 1.5, backgroundColor: '#F1F5F9', marginVertical: 20, borderStyle: 'dashed', borderRadius: 1 },
    locationDetailRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
    locLabel: { fontSize: 15, fontWeight: 'bold', color: Colors.dark },
    terminalLabel: { fontSize: 11, color: Colors.primary, fontWeight: 'bold', marginTop: 3 },
    airportName: { fontSize: 11, color: Colors.grey, marginTop: 5, lineHeight: 16 },
    metaGrid: { flexDirection: 'row', flexWrap: 'wrap' },
    metaItem: { width: '50%', marginBottom: 15 },
    metaLabel: { fontSize: 11, color: Colors.grey },
    metaValue: { fontSize: 15, fontWeight: 'bold', color: Colors.dark, marginTop: 4 },
    barcodeWrapper: { marginTop: 10, alignItems: 'center' },
    barcodeLines: { flexDirection: 'row', height: 45, alignItems: 'center' },
    barcodeLine: { backgroundColor: Colors.dark, height: '100%', marginRight: 2 },
    barcodeText: { fontSize: 12, color: Colors.grey, marginTop: 8, letterSpacing: 4 },
    downloadBtn: {
        backgroundColor: Colors.primary,
        marginHorizontal: 20,
        marginTop: 25,
        height: 56,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5,
    },
    downloadBtnText: { color: Colors.white, fontWeight: 'bold', fontSize: 16 },
    detailsSection: {
        backgroundColor: Colors.white,
        marginHorizontal: 20,
        marginTop: 20,
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    detailsLabel: { fontSize: 12, color: Colors.grey, fontWeight: '600' },
    detailsValue: { fontSize: 14, fontWeight: 'bold', color: Colors.dark, marginTop: 4 },
    detailsSubText: { color: Colors.grey, fontWeight: 'normal', fontSize: 12 },
    addMealBtn: {
        borderWidth: 1.5,
        borderColor: Colors.primary,
        borderRadius: 10,
        paddingHorizontal: 15,
        paddingVertical: 8,
    },
    addMealText: { color: Colors.primary, fontSize: 13, fontWeight: 'bold' },
    dividerThin: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 15 },
    rowBetween: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    mealTitle: { fontSize: 13, fontWeight: '700', color: Colors.dark },
    orderLink: { color: Colors.primary, fontSize: 12, fontWeight: 'bold' },
    mealItem: { fontSize: 13, color: Colors.dark, marginTop: 5 },
    payLabel: { fontSize: 13, color: Colors.grey },
    payVal: { fontSize: 13, color: Colors.dark, fontWeight: '500' },
    totalLabel: { fontSize: 16, fontWeight: 'bold', color: Colors.dark },
    totalVal: { fontSize: 18, fontWeight: 'bold', color: Colors.primary },
    methodCard: { backgroundColor: '#F8FAFC', borderRadius: 12, padding: 15, marginTop: 15 },
    methodLabel: { fontSize: 11, color: Colors.grey, marginBottom: 4 },
    methodValue: { fontSize: 13, fontWeight: 'bold', color: Colors.dark },
    actionRow: {
        flexDirection: 'row',
        marginHorizontal: 20,
        marginTop: 25,
        justifyContent: 'space-between',
    },
    cancelBtn: {
        flex: 1,
        borderWidth: 1.5,
        borderColor: '#E2E8F0',
        height: 52,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
        backgroundColor: Colors.white,
    },
    cancelText: { color: Colors.dark, fontWeight: 'bold', fontSize: 14 },
    supportBtn: {
        flex: 1,
        borderWidth: 1.5,
        borderColor: Colors.primary,
        height: 52,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#EEF2FF',
    },
    supportText: { color: Colors.primary, fontWeight: 'bold', fontSize: 14 },
});

export default TicketScreen;
