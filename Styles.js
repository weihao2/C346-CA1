import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    // Containers & Titles
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
        padding: 20,
    },
    homeContainer: {
        flex: 1,
        backgroundColor: '#F8FAFC',
        paddingTop: 20,
    },
    screenTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#0F172A',
        marginBottom: 16,
    },
    homeTitle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#0F172A',
        paddingHorizontal: 16,
        marginBottom: 10,
    },

    // Home List & Cards
    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 20,
    },
    sectionHeader: {
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 8,
        marginTop: 14,
        marginBottom: 8,
    },
    sectionHeaderText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    taskCard: {
        backgroundColor: '#FFFFFF',
        padding: 14,
        borderRadius: 10,
        marginBottom: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        elevation: 1,
    },
    taskText: {
        fontSize: 15,
        color: '#1E293B',
        fontWeight: '500',
        flex: 1,
        marginRight: 10,
    },

    // Status Badges
    badge: {
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 20,
    },
    badgeCompleted: {
        backgroundColor: '#DCFCE7',
    },
    badgeIncomplete: {
        backgroundColor: '#FEF3C7',
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '600',
    },
    badgeTextCompleted: {
        color: '#166534',
    },
    badgeTextIncomplete: {
        color: '#92400E',
    },

    // Forms (Add & Edit)
    formCard: {
        backgroundColor: '#FFFFFF',
        padding: 18,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: 20,
        elevation: 1,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#334155',
        marginBottom: 6,
        marginTop: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 15,
        color: '#0F172A',
        backgroundColor: '#F8FAFC',
        marginBottom: 10,
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 8,
        backgroundColor: '#F8FAFC',
        marginBottom: 10,
        overflow: 'hidden',
    },

    // Button Rows
    bottomButtons: {
        flexDirection: 'row',
        padding: 16,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
        gap: 10,
    },
    actionRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 10,
    },

    // Buttons (Named by function)
    addButton: {
        flex: 1,
        backgroundColor: '#2563EB',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
    },
    statusButton: {
        flex: 1,
        backgroundColor: '#E2E8F0',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
    },
    submitButton: {
        backgroundColor: '#2563EB',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 10,
    },
    saveButton: {
        flex: 1,
        backgroundColor: '#2563EB',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
    },
    deleteButton: {
        flex: 1,
        backgroundColor: '#DC2626',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
    },
    backButton: {
        alignSelf: 'flex-start',
        backgroundColor: '#E2E8F0',
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 8,
        marginBottom: 12,
    },

    // Button Text
    buttonTextWhite: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: 'bold',
    },
    buttonTextDark: {
        color: '#1E293B',
        fontSize: 15,
        fontWeight: 'bold',
    },
});

export { styles };