import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface ListItemProps {
    title: string;
    subtitle?: string;
    left?: React.ReactNode;
    right?: React.ReactNode;
    onPress?: () => void;
    style?: object;
    titleStyle?: object;
    subtitleStyle?: object;
}

export const ListItem = ({
    title,
    subtitle,
    left,
    right,
    onPress,
    style,
    titleStyle,
    subtitleStyle,
}: ListItemProps) => {
    return (
        <TouchableOpacity onPress={onPress} style={[styles.listItem, style]} activeOpacity={0.7}>
            {left && <View style={styles.listLeft}>{left}</View>}
            <View style={styles.listContent}>
                <Text numberOfLines={1} style={[styles.listTitle, titleStyle]}>
                    {title}
                </Text>
                {subtitle ? (
                    <Text numberOfLines={1} style={[styles.listSubtitle, subtitleStyle]}>
                        {subtitle}
                    </Text>
                ) : null}
            </View>
            {right && <View style={styles.listRight}>{right}</View>}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    listItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 6 },
    listLeft: { marginRight: 12 },
    listContent: { flex: 1 },
    listRight: { marginLeft: 12 },
    listTitle: { fontSize: 15, fontWeight: '600' },
    listSubtitle: { fontSize: 13, color: '#6B7280', marginTop: 2 },
});
