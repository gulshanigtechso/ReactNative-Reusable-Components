import { Platform, StyleSheet, TouchableOpacity } from "react-native";
import { useTheme } from "../Theme";

interface FABProps {
    onPress: () => void;
    icon: React.ReactNode;
    size?: number;
    style?: object;
    accessibilityLabel?: string;
}

export const FAB = ({ onPress, icon, size = 56, style, accessibilityLabel }: FABProps) => {
    const theme = useTheme();
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            accessibilityLabel={accessibilityLabel}
            style={[
                {
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: theme.colors.primary,
                },
                styles.fabShadow,
                style,
            ]}
        >
            {icon}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    fabShadow: Platform.select({
        android: { elevation: 6 },
        ios: { shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8 },
        default: {},
    }),
});