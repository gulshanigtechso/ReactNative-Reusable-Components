import { Pressable, StyleSheet, Text } from "react-native";

interface ChipProps {
    children: React.ReactNode;
    onPress?: () => void;
    style?: object;
    selected?: boolean;
}

export const Chip = ({ children, onPress, style, selected }: ChipProps) => {
    return (
        <Pressable onPress={onPress} style={({ pressed }) => [styles.chip, selected && styles.chipSelected, pressed && { opacity: 0.8 }, style]}>
            <Text style={styles.chipText}>{children}</Text>
        </Pressable>
    );
};


const styles = StyleSheet.create({

    chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, borderWidth: 1, borderColor: '#E6E9EE', alignSelf: 'flex-start' },
    chipText: { fontSize: 13 },
    chipSelected: { backgroundColor: '#EEF2FF', borderColor: '#C7D2FE' },
});