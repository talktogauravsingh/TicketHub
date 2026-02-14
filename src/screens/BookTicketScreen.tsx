import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    StatusBar,
    TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, SlidersHorizontal, ArrowRight } from 'lucide-react-native';
import { Colors } from '../theme/Colors';

const BookTicketScreen = ({ navigation }: any) => {
    const insets = useSafeAreaInsets();
    const [filter, setFilter] = useState('Recommended');

    const flights = [
        {
            id: 1,
            airline: 'IndiGo',
            flightNo: '6E-7357',
            from: 'DEL',
            to: 'DAC',
            departure: '09:00 PM',
            arrival: '11:20 PM',
            duration: '2h 20m',
            price: '₹5,690',
            logo: 'IndiGo',
        },
        {
            id: 2,
            airline: 'Air India',
            flightNo: 'AI-245',
            from: 'DEL',
            to: 'DAC',
            departure: '07:30 AM',
            arrival: '10:00 AM',
            duration: '2h 30m',
            price: '₹6,120',
            logo: 'Air India',
        },
        {
            id: 3,
            airline: 'Vistara',
            flightNo: 'UK-181',
            from: 'DEL',
            to: 'DAC',
            departure: '02:15 PM',
            arrival: '04:45 PM',
            duration: '2h 30m',
            price: '₹6,880',
            logo: 'Vistara',
        },
    ];

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color={Colors.white} size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Select Flight</Text>
                <TouchableOpacity style={styles.filterBtn}>
                    <SlidersHorizontal color={Colors.white} size={22} />
                </TouchableOpacity>
            </View>

            <View style={styles.routeBanner}>
                <Text style={styles.routeText}>Delhi (DEL) → Dhaka (DAC)</Text>
                <Text style={styles.dateBanner}>20 Dec 2023 | 2 Passengers | Economy</Text>
            </View>

            <View style={styles.filterContainer}>
                {['Recommended', 'Cheapest', 'Fastest'].map((f) => (
                    <TouchableOpacity
                        key={f}
                        style={[styles.filterChip, filter === f && styles.activeFilter]}
                        onPress={() => setFilter(f)}
                    >
                        <Text style={[styles.filterText, filter === f && styles.activeFilterText]}>{f}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView contentContainerStyle={styles.flightList}>
                {flights.map((flight) => (
                    <TouchableOpacity
                        key={flight.id}
                        style={styles.flightCard}
                        onPress={() => navigation.navigate('Ticket')}
                    >
                        <View style={styles.cardTop}>
                            <View>
                                <Text style={styles.airlineName}>{flight.airline}</Text>
                                <Text style={styles.flightNo}>{flight.flightNo}</Text>
                            </View>
                            <Text style={styles.priceText}>{flight.price}</Text>
                        </View>

                        <View style={styles.routeInfo}>
                            <View>
                                <Text style={styles.timeText}>{flight.departure}</Text>
                                <Text style={styles.cityText}>{flight.from}</Text>
                            </View>
                            <View style={styles.durationLine}>
                                <Text style={styles.durationText}>{flight.duration}</Text>
                                <View style={styles.line} />
                            </View>
                            <View style={{ alignItems: 'flex-end' }}>
                                <Text style={styles.timeText}>{flight.arrival}</Text>
                                <Text style={styles.cityText}>{flight.to}</Text>
                            </View>
                        </View>

                        <View style={styles.cardFooter}>
                            <Text style={styles.footerInfo}>Shortest Duration</Text>
                            <View style={styles.selectBtn}>
                                <Text style={styles.selectText}>Select</Text>
                                <ArrowRight size={14} color={Colors.primary} />
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}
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
    filterBtn: { width: 40, alignItems: 'flex-end' },
    headerTitle: {
        color: Colors.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
    routeBanner: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 20,
        paddingBottom: 25,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        alignItems: 'center',
    },
    routeText: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: '600',
    },
    dateBanner: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 12,
        marginTop: 5,
    },
    filterContainer: {
        flexDirection: 'row',
        padding: 20,
        justifyContent: 'space-between',
    },
    filterChip: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 12,
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        flex: 1,
        marginHorizontal: 5,
        alignItems: 'center',
    },
    activeFilter: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    filterText: {
        fontSize: 12,
        color: Colors.grey,
        fontWeight: '600',
    },
    activeFilterText: {
        color: Colors.white,
    },
    flightList: {
        paddingHorizontal: 20,
    },
    flightCard: {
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
    cardTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    airlineName: {
        fontSize: 15,
        fontWeight: 'bold',
        color: Colors.dark,
    },
    flightNo: {
        fontSize: 12,
        color: Colors.grey,
        marginTop: 2,
    },
    priceText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.primary,
    },
    routeInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    timeText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.dark,
    },
    cityText: {
        fontSize: 12,
        color: Colors.grey,
        marginTop: 4,
    },
    durationLine: {
        flex: 1,
        alignItems: 'center',
        marginHorizontal: 20,
    },
    durationText: {
        fontSize: 11,
        color: Colors.grey,
        marginBottom: 5,
    },
    line: {
        width: '100%',
        height: 1,
        backgroundColor: '#E2E8F0',
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 15,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
    },
    footerInfo: {
        fontSize: 12,
        color: '#10B981',
        fontWeight: '600',
    },
    selectBtn: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    selectText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Colors.primary,
        marginRight: 5,
    },
});

export default BookTicketScreen;
