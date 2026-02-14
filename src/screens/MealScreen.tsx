import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    TextInput,
    Image,
    StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Search, SlidersHorizontal, ChevronLeft, Star } from 'lucide-react-native';
import { Colors } from '../theme/Colors';

const categories = ['All items', 'Veg Only', 'Meal Combo', 'Beverage', 'Other'];

const MealScreen = ({ navigation }: any) => {
    const insets = useSafeAreaInsets();
    const [selectedCategory, setSelectedCategory] = useState('All items');

    const meals = [
        {
            id: 1,
            name: 'Aloo Tikki Meal Combo',
            description: '1 Aloo Tikki Burger + 1 Piri Piri Fries + 1 Cold drink',
            price: '380.55',
            rating: 4,
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=200&auto=format'
        },
        {
            id: 2,
            name: 'Exotic Vegetable with Plum Cake',
            description: 'Pie Plum cake with delicious vegetables',
            price: '450.10',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=200&auto=format'
        },
        {
            id: 3,
            name: 'High Protein Salad Bowl',
            description: 'Green Beans + Canned Lentils + Capers + Handful Arugula',
            price: '560.80',
            rating: 4,
            image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=200&auto=format'
        }
    ];

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color={Colors.white} size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Add Meal</Text>
                <View style={{ width: 40 }} />
            </View>

            <View style={styles.searchSection}>
                <View style={styles.searchBar}>
                    <Search size={20} color={Colors.grey} />
                    <TextInput
                        placeholder="Search food here..."
                        style={styles.searchInput}
                        placeholderTextColor={Colors.grey}
                    />
                    <TouchableOpacity style={styles.filterButton}>
                        <SlidersHorizontal size={20} color={Colors.primary} />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.categoryScroll}
                contentContainerStyle={styles.categoryContent}
            >
                {categories.map((cat) => (
                    <TouchableOpacity
                        key={cat}
                        style={[styles.categoryChip, selectedCategory === cat && styles.activeChip]}
                        onPress={() => setSelectedCategory(cat)}
                    >
                        <Text style={[styles.categoryText, selectedCategory === cat && styles.activeChipText]}>
                            {cat}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <ScrollView contentContainerStyle={[styles.mealList, { paddingBottom: insets.bottom + 100 }]}>
                {meals.map((meal) => (
                    <View key={meal.id} style={styles.mealCard}>
                        <Image source={{ uri: meal.image }} style={styles.mealImage} />
                        <View style={styles.mealInfo}>
                            <View style={styles.mealHeader}>
                                <Text style={styles.mealName} numberOfLines={2}>{meal.name}</Text>
                                <View style={styles.ratingRow}>
                                    {[1, 2, 3, 4, 5].map(s => (
                                        <Star key={s} size={12} color={s <= meal.rating ? "#F59E0B" : "#CBD5E1"} fill={s <= meal.rating ? "#F59E0B" : "none"} />
                                    ))}
                                </View>
                            </View>
                            <Text style={styles.mealDesc} numberOfLines={2}>{meal.description}</Text>
                            <View style={styles.mealFooter}>
                                <View>
                                    <Text style={styles.price}>₹{meal.price}</Text>
                                    <Text style={styles.gstText}>incl. 5% GST</Text>
                                </View>
                                {meal.id === 1 ? (
                                    <View style={styles.quantityContainer}>
                                        <TouchableOpacity style={styles.qtyBtn}><Text style={styles.qtySymbol}>-</Text></TouchableOpacity>
                                        <Text style={styles.qtyValue}>1</Text>
                                        <TouchableOpacity style={styles.qtyBtn}><Text style={styles.qtySymbol}>+</Text></TouchableOpacity>
                                    </View>
                                ) : (
                                    <TouchableOpacity
                                        style={styles.addButton}
                                        onPress={() => navigation.navigate('Checkout')}
                                    >
                                        <Text style={styles.addButtonText}>Add</Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>
                    </View>
                ))}
            </ScrollView>

            <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 20 }]}>
                <View>
                    <Text style={styles.totalItems}>Total items in cart</Text>
                    <Text style={styles.totalPrice}>₹380.55 <Text style={styles.itemCount}>| 1 item</Text></Text>
                </View>
                <TouchableOpacity
                    style={styles.continueButton}
                    onPress={() => navigation.navigate('Checkout')}
                >
                    <Text style={styles.continueButtonText}>Continue</Text>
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        paddingBottom: 20,
    },
    backBtn: {
        width: 40,
    },
    headerTitle: {
        color: Colors.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
    searchSection: {
        backgroundColor: Colors.primary,
        padding: 20,
        paddingTop: 0,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },
    searchBar: {
        backgroundColor: Colors.white,
        borderRadius: 15,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        height: 52,
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        color: Colors.dark,
        fontSize: 14,
    },
    filterButton: {
        marginLeft: 10,
        padding: 5,
    },
    categoryScroll: {
        marginVertical: 20,
        maxHeight: 40,
    },
    categoryContent: {
        paddingHorizontal: 20,
    },
    categoryChip: {
        paddingHorizontal: 18,
        justifyContent: 'center',
        borderRadius: 20,
        backgroundColor: '#F3F7FF',
        marginRight: 10,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    activeChip: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    categoryText: {
        color: Colors.grey,
        fontSize: 13,
        fontWeight: '500',
    },
    activeChipText: {
        color: Colors.white,
    },
    mealList: {
        padding: 20,
    },
    mealCard: {
        flexDirection: 'row',
        backgroundColor: Colors.white,
        borderRadius: 18,
        padding: 12,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
    mealImage: {
        width: 90,
        height: 90,
        borderRadius: 12,
    },
    mealInfo: {
        flex: 1,
        marginLeft: 15,
    },
    mealHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    mealName: {
        fontSize: 15,
        fontWeight: 'bold',
        color: Colors.dark,
        flex: 1,
    },
    ratingRow: {
        flexDirection: 'row',
        marginLeft: 5,
        marginTop: 2,
    },
    mealDesc: {
        fontSize: 12,
        color: Colors.grey,
        marginTop: 4,
        lineHeight: 16,
    },
    mealFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginTop: 12,
    },
    price: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.dark,
    },
    gstText: {
        fontSize: 10,
        color: Colors.grey,
    },
    addButton: {
        paddingHorizontal: 22,
        paddingVertical: 8,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: Colors.primary,
    },
    addButtonText: {
        color: Colors.primary,
        fontWeight: 'bold',
        fontSize: 13,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.primary,
        borderRadius: 10,
        padding: 4,
    },
    qtyBtn: {
        width: 28,
        height: 28,
        justifyContent: 'center',
        alignItems: 'center',
    },
    qtySymbol: {
        color: Colors.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
    qtyValue: {
        color: Colors.white,
        paddingHorizontal: 12,
        fontWeight: 'bold',
        fontSize: 15,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        backgroundColor: Colors.white,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -10 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 10,
    },
    totalItems: {
        fontSize: 11,
        color: Colors.grey,
    },
    totalPrice: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.dark,
    },
    itemCount: {
        color: Colors.grey,
        fontWeight: 'normal',
        fontSize: 15,
    },
    continueButton: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 35,
        paddingVertical: 14,
        borderRadius: 12,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    continueButtonText: {
        color: Colors.white,
        fontWeight: 'bold',
        fontSize: 15,
    },
});

export default MealScreen;
