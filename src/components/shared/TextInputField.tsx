import { KeyboardTypeOptions, Platform, StyleSheet, Text, TextInput, View } from "react-native";
import { useTheme } from "../Theme";

interface TextInputFieldProps {
    label?: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    helperText?: string;
    error?: string;
    secureTextEntry?: boolean;
    keyboardType?: KeyboardTypeOptions;
    style?: object;
    inputStyle?: object;
    multiline?: boolean;
    numberOfLines?: number;
    leftComponent?: React.ReactNode;
    rightComponent?: React.ReactNode;
}

export const TextInputField = ({
    label,
    value,
    onChangeText,
    placeholder,
    helperText,
    error,
    secureTextEntry,
    keyboardType = 'default',
    style,
    inputStyle,
    multiline = false,
    numberOfLines = 1,
    leftComponent,
    rightComponent,
}: TextInputFieldProps) => {
    const theme = useTheme();
    return (
        <View style={[styles.field, style]}>
            {label ? <Text style={styles.label}>{label}</Text> : null}
            <View style={[styles.inputRow, { borderColor: error ? theme.colors.danger : theme.colors.border }]}>
                {leftComponent && <View style={styles.side}>{leftComponent}</View>}
                <TextInput
                    style={[styles.input, inputStyle, multiline && { height: Math.max(48, numberOfLines * 20) }]}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    secureTextEntry={secureTextEntry}
                    keyboardType={keyboardType}
                    multiline={multiline}
                    numberOfLines={numberOfLines}
                />
                {rightComponent && <View style={styles.side}>{rightComponent}</View>}
            </View>
            {error ? <Text style={[styles.helper, { color: theme.colors.danger }]}>{error}</Text> : helperText ? <Text style={styles.helper}>{helperText}</Text> : null}
        </View>
    );
};

const styles = StyleSheet.create({
    field: { marginVertical: 6 },
    label: { fontSize: 13, marginBottom: 6, color: '#111827' },
    inputRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 10, paddingHorizontal: 10, backgroundColor: '#fff' },
    input: { flex: 1, minHeight: 44, paddingVertical: Platform.OS === 'ios' ? 12 : 8 },
    helper: { marginTop: 6, fontSize: 12, color: '#6B7280' },
    side: { marginHorizontal: 6 },
});