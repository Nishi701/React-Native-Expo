import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { FILTER_OPTIONS, FilterOptions } from '@/constants/tasks';
import { Colour } from '@/constants/Colour';

type FilterTabsProps = {
    selected: FilterOptions;
    onSelect: (option: FilterOptions) => void;
}
const FilterTabs = ({ selected, onSelect }: FilterTabsProps) => {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            {
                FILTER_OPTIONS.map((item) => {
                    const isSelected = item === selected;
                    return (
                        <TouchableOpacity
                            key={item}
                            style={[styles.tab, isSelected && styles.tabSelected]}
                            onPress={() => onSelect(item)}
                        >
                            <Text
                                style={[styles.tabText, isSelected && styles.tabTextSelected]}>
                                {item}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
        </ScrollView>
    )
}

export default FilterTabs

const styles = StyleSheet.create({

    container: {
        gap: 10,
        paddingVertical: 12,
    },

    tab: {
        alignSelf: 'flex-start',
        paddingHorizontal: 22,
        paddingVertical: 10,
        borderRadius: 22,
        backgroundColor: Colour.surface,
        borderWidth: 1,
        borderColor: Colour.border,
    },

    tabSelected: {
        backgroundColor: Colour.primary,
        borderColor: Colour.primary,
    },

    tabText: {
        fontSize: 14,
        fontWeight: "500",
        color: Colour.textSecondary,

    },
    tabTextSelected: {
        color: "#FFFFFF",
        fontWeight: "600",
    }
})