import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import  {Colour } from '@/constants/Colour'
import { StatusBar } from 'expo-status-bar'
import { tasks } from '@/constants/tasks'
import Header from '@/components/Header';
import DateSelector from '@/components/DateSelector';
import FilterTabs from '@/components/FilterTabs'
import TaskCard from '@/components/TaskCard'

const index = () => {
  // using safe area with hooks
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = React.useState("All");
  return (
    <View style={[styles.container,{ paddingTop: insets.top }]}>
      <StatusBar style='light'/>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <TaskCard task={item} />}
        ListHeaderComponent={
          <>
            <Header />
            <DateSelector />
            <FilterTabs selected={activeFilter} onSelect={setActiveFilter} />
          </>
        }
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />

    </View>
  )
}

export default index

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colour.background,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
})
