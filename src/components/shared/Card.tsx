import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useTheme } from "../Theme";

interface CardProps {
    children: React.ReactNode;
    style?: object;
    padding?: number;
    onPress?: () => void;
    elevation?: number;
}

export const Card = ({ children, style, padding = 12, onPress, elevation = 1 }: CardProps) => {
    const theme = useTheme();

    const Container = onPress ? TouchableOpacity : View;

    return (
        <Container
            onPress={onPress}
            activeOpacity={0.9}
            style={[
                styles.card,
                { backgroundColor: theme.colors.background, padding, borderColor: theme.colors.border },
                elevation
                    ? { shadowColor: '#000', shadowOpacity: 0.05 * elevation, shadowRadius: 2 * elevation, elevation }
                    : undefined,
                style,
            ]}
        >
            {children}
        </Container>
    );
};

const styles = StyleSheet.create({
    card: { borderRadius: 12, borderWidth: 1, overflow: 'hidden' },
});