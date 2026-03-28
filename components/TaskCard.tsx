import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colour } from '@/constants/Colour';
import { tasks, TaskType } from '@/constants/tasks';
import { Ionicons } from '@expo/vector-icons';

const STATUS_COLOR = {
    "done": Colour.statusDone,
    "in-progress": Colour.statusInProgress,
    "todo": Colour.statusTodo,
}
type TaskCardProps = {
    task: TaskType;
}

const TaskCard = ({ task }: TaskCardProps) => {
    return (
        <View style={styles.card}>
            <View style={styles.content}>
                <Text style={styles.title}>{task.name}</Text>
                <View style={styles.footer}>
                    <View style={styles.timeRow}>
                        <Ionicons name="time-outline" size={14} color={Colour.primary} />
                        <Text style={styles.time}>{task.time}</Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: STATUS_COLOR[task.status] }]}>
                        <Text style={styles.statusText}>{task.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</Text>
                     </View>    
                </View>
            </View>
            <View style={[styles.iconBadge, { backgroundColor: task.icon.backgroundColor }]}>
                <Ionicons name={task.icon.name === 'sun' ? 'sunny' : task.icon.name as any} size={20} color="#FFFFFF" />
            </View>
        </View>

    )
}

export default TaskCard

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colour.surface,
        borderRadius: 18,
        padding: 18,
        marginHorizontal: 20,
        marginBottom: 14,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colour.border,
    },
    content: {
        flex: 1,
    },
    category: {
        fontSize: 12,
        color: Colour.textSecondary,
        marginBottom: 6,
    },
    title: {
        color: Colour.textPrimary,
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 14,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    timeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    time: {
        fontSize: 12,
        color: Colour.primary,
        fontWeight: '500',
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    iconBadge: {
        width: 42,
        height: 42,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 14,
    },
})