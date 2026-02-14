import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import OTPScreen from '../screens/OTPScreen';
import HomeScreen from '../screens/HomeScreen';
import BookTicketScreen from '../screens/BookTicketScreen';
import MealScreen from '../screens/MealScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import ReviewScreen from '../screens/ReviewScreen';
import SuccessScreen from '../screens/SuccessScreen';
import TicketScreen from '../screens/TicketScreen';
import PlaceholderScreen from '../screens/PlaceholderScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Welcome"
                screenOptions={{
                    headerShown: false,
                }}
            >
                <Stack.Screen name="Welcome" component={WelcomeScreen} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="OTP" component={OTPScreen} />
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="BookTicket" component={BookTicketScreen} />
                <Stack.Screen name="Meals" component={MealScreen} />
                <Stack.Screen name="Checkout" component={CheckoutScreen} />
                <Stack.Screen name="Review" component={ReviewScreen} />
                <Stack.Screen name="Success" component={SuccessScreen} />
                <Stack.Screen name="Ticket" component={TicketScreen} />
                <Stack.Screen name="Trips" component={PlaceholderScreen} />
                <Stack.Screen name="Updates" component={PlaceholderScreen} />
                <Stack.Screen name="Profile" component={PlaceholderScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
