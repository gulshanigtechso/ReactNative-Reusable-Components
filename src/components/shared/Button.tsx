import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import { useTheme } from '../Theme';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary';
    disabled?: boolean;
    style?: object;
    textStyle?: object;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    accessibilityLabel?: string;
}

const Button = ({
    title,
    onPress,
    variant = 'primary',
    disabled = false,
    style,
    textStyle,
    leftIcon,
    rightIcon,
    accessibilityLabel,
}: ButtonProps) => {
    const theme = useTheme();
    const isPrimary = variant === 'primary';
    const backgroundColor = disabled ? theme.colors.border : isPrimary ? theme.colors.primary : 'transparent';
    const borderColor = isPrimary ? 'transparent' : theme.colors.border;
    const color = isPrimary ? theme.colors.primaryText : theme.colors.primary;

    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            disabled={disabled}
            accessibilityLabel={accessibilityLabel}
            style={[
                styles.button,
                { backgroundColor, borderColor },
                disabled && styles.buttonDisabled,
                style,
            ]}
        >
            {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
            <Text style={[styles.buttonText, { color }, textStyle]}>{title}</Text>
            {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        height: 44,
        borderRadius: 10,
        paddingHorizontal: 16,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        borderWidth: 1,
    },
    buttonText: { fontSize: 16, fontWeight: '600' },
    buttonDisabled: { opacity: 0.6 },
    iconLeft: { marginRight: 8 },
    iconRight: { marginLeft: 8 },
});

export default Button;