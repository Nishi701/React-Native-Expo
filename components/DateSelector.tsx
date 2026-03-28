import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Colour } from '@/constants/Colour';

type DateItem = {
    month: string;
    day: string;
    weekday: string;
    key: string;
}

const generateDates = (numDays: number = 7): DateItem[] => {
    const dates: DateItem[] = [];
    const today = new Date();

    for (let i = 0; i < numDays; i++) {
        const currentDate = new Date();
        currentDate.setDate(today.getDate() + i);

        dates.push({
            month: currentDate.toLocaleString("default", { month: "short" }), // Jan, Feb
            day: currentDate.getDate().toString(),
            weekday: currentDate.toLocaleString("default", { weekday: "short" }), // Mon, Tue
            key: currentDate.toISOString(),
        });
    }

    return dates;
};

const dates = generateDates();
const DEFAULT_SELECTED_DATE_KEY = dates[0].key;

const DateSelector = () => {
    const [selectedDateKey, setSelectedDateKey] = React.useState(DEFAULT_SELECTED_DATE_KEY);
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >

            {dates.map((item) => {
                const isSelected = item.key === selectedDateKey;

                return (
                    <TouchableOpacity
                        key={item.key}
                        onPress={() => setSelectedDateKey(item.key)}
                        style={[
                            styles.dateItem,
                            isSelected && styles.dateItemSelected,
                        ]}
                    >
                        <Text style={[styles.month, isSelected && styles.selectedText]}>
                            {item.month}
                        </Text>
                        <Text style={[styles.day, isSelected && styles.selectedText]}>
                            {item.day}
                        </Text>
                        <Text style={[styles.weekday, isSelected && styles.selectedText]}>
                            {item.weekday}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </ScrollView>
    )
}

export default DateSelector

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        gap: 8,
        paddingVertical: 12,
    },
    dateItem: {
        alignItems: "center",
        alignSelf: "flex-start",
        paddingHorizontal: 16,
        paddingVertical: 12, borderRadius: 20,
        minWidth: 64,
    },
    dateItemSelected: {
        backgroundColor: Colour.primary,

    },
    month: {
        fontSize: 12,
        color: Colour.textSecondary,
        marginBottom: 6,
    },
    day: {
        fontSize: 22,
        fontWeight: "700",
        color: Colour.textPrimary,
        marginBottom: 6,
    },
    weekday: {
        fontSize: 12,
        color: Colour.textSecondary,
    },
    selectedText: {
        color: '#ffffff',
    }
})