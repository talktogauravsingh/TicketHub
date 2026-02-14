import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    StatusBar,
    Dimensions,
} from 'react-native';
import {
    ArrowLeftRight,
    Calendar,
    Home as HomeIcon,
    Briefcase,
    Bell,
    User
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../theme/Colors';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }: any) => {
    const insets = useSafeAreaInsets();
    const [tripType, setTripType] = useState('oneWay');

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header - Fixed Blue Background with Safe Area */}
                <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
                    <Text style={styles.greeting}>Hi, Vaishali</Text>
                    <Text style={styles.title}>Book your flight</Text>
                </View>

                {/* Booking Card */}
                <View style={styles.bookingCard}>
                    <View style={styles.tabContainer}>
                        <TouchableOpacity
                            style={[styles.tab, tripType === 'oneWay' && styles.activeTab]}
                            onPress={() => setTripType('oneWay')}
                        >
                            <Text style={[styles.tabText, tripType === 'oneWay' && styles.activeTabText]}>One Way</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tab, tripType === 'roundTrip' && styles.activeTab]}
                            onPress={() => setTripType('roundTrip')}
                        >
                            <Text style={[styles.tabText, tripType === 'roundTrip' && styles.activeTabText]}>Round Trip</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.inputsSection}>
                        <View style={styles.locationContainer}>
                            <View style={styles.locationBox}>
                                <Text style={styles.label}>From</Text>
                                <Text style={styles.locationValue}>Delhi - DEL</Text>
                            </View>

                            <TouchableOpacity style={styles.swapButton}>
                                <ArrowLeftRight size={18} color={Colors.primary} />
                            </TouchableOpacity>

                            <View style={[styles.locationBox, { alignItems: 'flex-end' }]}>
                                <Text style={styles.label}>To</Text>
                                <Text style={styles.locationValue}>Dhaka - DAC</Text>
                            </View>
                        </View>

                        <View style={styles.inputField}>
                            <Text style={styles.label}>Departure Date</Text>
                            <View style={styles.fieldValueRow}>
                                <Text style={styles.fieldValue}>Sat, Dec 17</Text>
                                <Calendar size={18} color={Colors.grey} />
                            </View>
                        </View>

                        <View style={styles.row}>
                            <View style={[styles.inputField, { flex: 1, marginRight: 10 }]}>
                                <Text style={styles.label}>Passengers</Text>
                                <Text style={styles.fieldValue}>02</Text>
                            </View>
                            <View style={[styles.inputField, { flex: 1 }]}>
                                <Text style={styles.label}>Class</Text>
                                <Text style={styles.fieldValue}>Economy</Text>
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.searchButton}
                            onPress={() => navigation.navigate('BookTicket')}
                        >
                            <Text style={styles.searchButtonText}>Search Flight</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Upcoming Flights Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Upcoming Flights</Text>
                </View>

                <TouchableOpacity
                    style={styles.upcomingFlightCard}
                    onPress={() => navigation.navigate('Ticket')}
                >
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardDate}>20 Dec 2023</Text>
                        <Text style={styles.cardTime}>9:00AM-11:20AM</Text>
                    </View>

                    <View style={styles.routeRow}>
                        <View>
                            <Text style={styles.cardCityCode}>DEL</Text>
                            <Text style={styles.cardCityName}>Delhi</Text>
                        </View>

                        <View style={styles.durationLineContainer}>
                            <Text style={styles.cardDuration}>2h 50m</Text>
                            <View style={styles.cardLine} />
                            <View style={styles.planeCircle}>
                                <View style={styles.planeDot} />
                            </View>
                        </View>

                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={styles.cardCityCode}>DAC</Text>
                            <Text style={styles.cardCityName}>Dhaka</Text>
                        </View>
                    </View>

                    <View style={styles.cardFooter}>
                        <View style={styles.footerCol}>
                            <Text style={styles.footerLabel}>Seat No.</Text>
                            <Text style={styles.footerVal}>24C</Text>
                        </View>
                        <View style={styles.footerCol}>
                            <Text style={styles.footerLabel}>Terminal</Text>
                            <Text style={styles.footerVal}>03</Text>
                        </View>
                        <View style={[styles.footerCol, { borderRightWidth: 0 }]}>
                            <Text style={styles.footerLabel}>Gate No.</Text>
                            <Text style={styles.footerVal}>F4</Text>
                        </View>
                    </View>
                </TouchableOpacity>
            </ScrollView>

            {/* Bottom Nav */}
            <View style={[styles.bottomNav, { paddingBottom: insets.bottom + 10 }]}>
                <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
                    <HomeIcon size={24} color={Colors.primary} />
                    <Text style={[styles.navText, { color: Colors.primary }]}>Home</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Trips')}>
                    <Briefcase size={24} color={Colors.grey} />
                    <Text style={styles.navText}>Trips</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Updates')}>
                    <Bell size={24} color={Colors.grey} />
                    <Text style={styles.navText}>Updates</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Profile')}>
                    <User size={24} color={Colors.grey} />
                    <Text style={styles.navText}>Profile</Text>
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
    scrollContent: {
        paddingBottom: 120,
    },
    header: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 25,
        paddingBottom: 70,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    greeting: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 16,
    },
    title: {
        color: Colors.white,
        fontSize: 26,
        fontWeight: 'bold',
        marginTop: 5,
    },
    bookingCard: {
        backgroundColor: Colors.white,
        marginHorizontal: 20,
        marginTop: -45,
        borderRadius: 24,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 10,
    },
    tabContainer: {
        flexDirection: 'row',
        marginBottom: 20,
        backgroundColor: '#F1F5F9',
        borderRadius: 12,
        padding: 4,
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 10,
    },
    activeTab: {
        backgroundColor: Colors.white,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    tabText: {
        color: Colors.grey,
        fontWeight: '600',
        fontSize: 14,
    },
    activeTabText: {
        color: Colors.primary,
    },
    inputsSection: {},
    locationContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        zIndex: 1,
    },
    locationBox: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        padding: 12,
        backgroundColor: '#F8FAFC',
    },
    label: {
        fontSize: 12,
        color: Colors.grey,
        marginBottom: 4,
    },
    locationValue: {
        fontSize: 15,
        fontWeight: 'bold',
        color: Colors.dark,
    },
    swapButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: -12,
        zIndex: 2,
    },
    inputField: {
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        padding: 12,
        backgroundColor: '#F8FAFC',
        marginBottom: 15,
    },
    fieldValueRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    fieldValue: {
        fontSize: 15,
        fontWeight: 'bold',
        color: Colors.dark,
    },
    row: {
        flexDirection: 'row',
    },
    searchButton: {
        backgroundColor: Colors.primary,
        height: 56,
        borderRadius: 15,
        marginTop: 10,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5,
    },
    searchButtonText: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
    sectionHeader: {
        paddingHorizontal: 25,
        marginTop: 30,
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.dark,
    },
    upcomingFlightCard: {
        backgroundColor: Colors.white,
        marginHorizontal: 20,
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
        paddingBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    cardDate: {
        fontSize: 14,
        color: Colors.dark,
        fontWeight: '600',
    },
    cardTime: {
        fontSize: 14,
        color: Colors.grey,
    },
    routeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 25,
    },
    cardCityCode: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.dark,
    },
    cardCityName: {
        fontSize: 12,
        color: Colors.grey,
        marginTop: 2,
    },
    durationLineContainer: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: 15,
    },
    cardDuration: {
        fontSize: 12,
        color: Colors.grey,
        marginBottom: 8,
    },
    cardLine: {
        width: '100%',
        height: 2,
        backgroundColor: '#F1F5F9',
    },
    planeCircle: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: Colors.primary,
        position: 'absolute',
        bottom: -5,
    },
    planeDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: Colors.white,
        position: 'absolute',
        alignSelf: 'center',
        top: 4,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        padding: 15,
    },
    footerCol: {
        flex: 1,
        alignItems: 'center',
        borderRightWidth: 1,
        borderRightColor: '#E2E8F0',
    },
    footerLabel: {
        fontSize: 11,
        color: Colors.grey,
        marginBottom: 4,
    },
    footerVal: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Colors.dark,
    },
    bottomNav: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        backgroundColor: Colors.white,
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingTop: 15,
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
    },
    navItem: {
        alignItems: 'center',
    },
    navText: {
        fontSize: 12,
        marginTop: 4,
        color: Colors.grey,
    },
});

export default HomeScreen;
