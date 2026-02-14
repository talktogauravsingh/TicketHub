import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    Image,
    StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CheckCircle2 } from 'lucide-react-native';
import { Colors } from '../theme/Colors';

const SuccessScreen = ({ navigation }: any) => {
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
                <Text style={styles.headerTitle}>Order Processed</Text>
            </View>

            <View style={styles.content}>
                <View style={styles.successWrapper}>
                    <View style={styles.successCircle}>
                        <CheckCircle2 color={Colors.white} size={60} strokeWidth={2.5} />
                    </View>
                    <View style={styles.sparkle1} />
                    <View style={styles.sparkle2} />
                </View>

                <Text style={styles.title}>Thank You!</Text>
                <Text style={styles.subtitle}>Your meal order has been successfully{'\n'}added to your flight ticket.</Text>

                <View style={styles.ticketSnippet}>
                    <Text style={styles.snippetLabel}>FLIGHT ROUTE</Text>
                    <Text style={styles.snippetValue}>Delhi (DEL) → Dhaka (DAC)</Text>
                    <Text style={styles.snippetAirline}>IndiGo - 6E7357</Text>
                </View>

                <TouchableOpacity
                    style={styles.detailsLink}
                    onPress={() => navigation.navigate('Ticket')}
                >
                    <Text style={styles.detailsLinkText}>View Ticket Details</Text>
                </TouchableOpacity>
            </View>

            <View style={[styles.footer, { paddingBottom: insets.bottom + 30 }]}>
                <TouchableOpacity
                    style={styles.homeBtn}
                    onPress={() => navigation.navigate('Home')}
                >
                    <Text style={styles.homeBtnText}>Back to Dashboard</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    header: {
        backgroundColor: Colors.primary,
        padding: 20,
        alignItems: 'center',
        paddingBottom: 40,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
    },
    headerTitle: {
        color: Colors.white,
        fontSize: 20,
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: 40,
        paddingTop: 60,
    },
    successWrapper: {
        width: 140,
        height: 140,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 40,
    },
    successCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.4,
        shadowRadius: 15,
        elevation: 10,
    },
    sparkle1: {
        position: 'absolute',
        top: 5,
        right: 5,
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#EEF2FF',
    },
    sparkle2: {
        position: 'absolute',
        bottom: 10,
        left: 0,
        width: 15,
        height: 15,
        borderRadius: 8,
        backgroundColor: '#F3F7FF',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: Colors.dark,
        textAlign: 'center',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.grey,
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 40,
    },
    ticketSnippet: {
        backgroundColor: '#F8FAFC',
        borderRadius: 20,
        padding: 20,
        width: '100%',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderStyle: 'dashed',
    },
    snippetLabel: {
        fontSize: 10,
        color: Colors.grey,
        fontWeight: 'bold',
        letterSpacing: 1.5,
        marginBottom: 8,
    },
    snippetValue: {
        fontSize: 15,
        fontWeight: 'bold',
        color: Colors.dark,
    },
    snippetAirline: {
        fontSize: 12,
        color: Colors.primary,
        fontWeight: '600',
        marginTop: 4,
    },
    detailsLink: {
        marginTop: 25,
    },
    detailsLinkText: {
        color: Colors.primary,
        fontSize: 15,
        fontWeight: 'bold',
        textDecorationLine: 'underline',
    },
    footer: {
        padding: 25,
    },
    homeBtn: {
        backgroundColor: Colors.primary,
        height: 56,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5,
    },
    homeBtnText: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default SuccessScreen;
