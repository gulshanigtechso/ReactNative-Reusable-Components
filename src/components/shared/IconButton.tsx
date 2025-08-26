import { TouchableOpacity } from "react-native";
import { useTheme } from "../Theme";

interface IconButtonProps {
    onPress: () => void;
    icon: React.ReactNode;
    size?: number;
    style?: object;
    accessibilityLabel?: string;
    disabled?: boolean;
}

export const IconButton = ({ onPress, icon, size = 40, style, accessibilityLabel, disabled }: IconButtonProps) => {
    const theme = useTheme();
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[
                { width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center' },
                { backgroundColor: theme.colors.surface },
                style,
            ]}
            activeOpacity={0.8}
            accessibilityLabel={accessibilityLabel}
            disabled={disabled}
        >
            {icon}
        </TouchableOpacity>
    );
};