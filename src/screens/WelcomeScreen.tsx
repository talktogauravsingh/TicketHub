import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ImageBackground,
    TouchableOpacity,
    StatusBar,
    Animated,
    Easing,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowRight } from 'lucide-react-native';
import { Colors } from '../theme/Colors';

const WelcomeScreen = ({ navigation }: any) => {
    const insets = useSafeAreaInsets();
    const scaleValue = useRef(new Animated.Value(1)).current;
    const bubbleValue = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Pulse animation for the button
        Animated.loop(
            Animated.sequence([
                Animated.timing(scaleValue, {
                    toValue: 1.1,
                    duration: 1000,
                    useNativeDriver: true,
                    easing: Easing.inOut(Easing.ease),
                }),
                Animated.timing(scaleValue, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                    easing: Easing.inOut(Easing.ease),
                }),
            ])
        ).start();

        // Bubble expansion animation
        Animated.loop(
            Animated.timing(bubbleValue, {
                toValue: 1,
                duration: 2000,
                useNativeDriver: true,
                easing: Easing.out(Easing.quad),
            })
        ).start();
    }, []);

    const bubbleScale = bubbleValue.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 2],
    });

    const bubbleOpacity = bubbleValue.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0.6, 0.3, 0],
    });

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            <ImageBackground
                source={require('../assets/welcome_bg.png')}
                style={styles.background}
                resizeMode="cover"
            >
                <View style={[styles.overlay, { paddingTop: insets.top, paddingBottom: insets.bottom + 40 }]}>
                    <View style={styles.content}>
                        <Text style={styles.title}>
                            Elevate{'\n'}Your Travel{'\n'}Experience
                        </Text>

                        <View style={styles.bottomSection}>
                            <View style={styles.buttonWrapper}>
                                {/* Animated Bubble Effect */}
                                <Animated.View
                                    style={[
                                        styles.bubble,
                                        {
                                            transform: [{ scale: bubbleScale }],
                                            opacity: bubbleOpacity
                                        }
                                    ]}
                                />

                                <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
                                    <TouchableOpacity
                                        style={styles.button}
                                        onPress={() => navigation.navigate('Login')}
                                        activeOpacity={0.8}
                                    >
                                        <ArrowRight color={Colors.primary} size={35} strokeWidth={2.5} />
                                    </TouchableOpacity>
                                </Animated.View>
                            </View>
                        </View>
                    </View>
                </View>
            </ImageBackground>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    background: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.15)',
    },
    content: {
        flex: 1,
        paddingHorizontal: 30,
        justifyContent: 'flex-end',
    },
    title: {
        fontSize: 48,
        fontWeight: '800',
        color: Colors.white,
        lineHeight: 56,
        marginBottom: 50,
        letterSpacing: -1,
    },
    bottomSection: {
        alignItems: 'flex-end',
    },
    buttonWrapper: {
        width: 86,
        height: 86,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bubble: {
        position: 'absolute',
        width: 86,
        height: 86,
        borderRadius: 43,
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
    },
    button: {
        width: 86,
        height: 86,
        borderRadius: 43,
        backgroundColor: Colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 10,
        zIndex: 2,
    },
});

export default WelcomeScreen;
