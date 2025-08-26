import { Text, View } from "react-native";

interface BadgeProps {
    children: React.ReactNode;
    size?: 'small' | 'large';
    style?: object;
}

export const Badge = ({ children, size = 'small', style }: BadgeProps) => {
    const height = size === 'large' ? 28 : 20;
    return (
        <View style={[{ paddingHorizontal: 8, height, borderRadius: height / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F1F5F9' }, style]}>
            <Text numberOfLines={1} style={{ fontSize: 12 }}>{children}</Text>
        </View>
    );
};