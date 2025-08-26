import { StyleSheet, View } from "react-native";

interface DividerProps {
    style?: object;
}

export const Divider = ({ style }: DividerProps) => <View style={[{ height: StyleSheet.hairlineWidth, backgroundColor: '#E6E9EE', width: '100%' }, style]} />;